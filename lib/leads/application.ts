import { createHash, randomUUID } from "node:crypto";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { z } from "zod";
import { bands, localCurrency, OTHER_TRADE, trades, validBrief, validCapacity, validDeadline, validIndustry, validName,
  validRevenue, validSite, validWhatsapp, type ApplicationReceipt } from "@/components/apply/application";
import { allowsSite, getPackage, requiresBrief, scopeErrors, scopeSummary } from "@/components/apply/catalog";
import { inferCountry, validArea, displayArea } from "@/components/apply/area";
import { receiptFields } from "@/lib/system/application-receipts";
import { adminDb, firestoreReady, withTimeout } from "@/lib/firebase/admin";
import { scoreLead } from "./score";

const line = (max: number) => z.string().trim().min(1).max(max).regex(/^[^\r\n]+$/);
const optionalText = (max: number) => z.string().trim().max(max).default("");
const optionalLine = (max: number) => z.string().trim().max(max).regex(/^[^\r\n]*$/).default("");
export const attemptId = z.string().regex(/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i).toLowerCase();
// A returning applicant may still have the old range open in another tab.
const legacyRange = (country: string) => bands(country)[2].replace("to under", "to");

// Keep guided and embedded applications on the same validation and delivery contract.
export const applicationSchema = z.object({
  submissionId: attemptId,
  schemaVersion: z.literal(2).optional(),
  need: z.enum(["partnership", "software", "package"]).default("partnership"),
  package: optionalText(48),
  trade: line(120).refine(name => trades.some(t => t.name === name)),
  industry: optionalLine(120),
  scope: optionalLine(120),
  detail: optionalLine(200),
  jobs: z.array(line(120)).max(3).default([]),
  capacity: optionalLine(120).refine(validCapacity),
  deadline: optionalLine(10).refine(validDeadline),
  country: optionalText(80),
  city: line(80),
  revenue: optionalText(80),
  site: optionalText(300).refine(validSite),
  goals: optionalText(3000),
  name: line(120).refine(validName),
  email: z.string().trim().email().max(200).toLowerCase(),
  whatsapp: optionalText(40).refine(validWhatsapp),
  consent: z.literal(true),
  placement: z.enum(["home", "band", "article", "area", "contact", "apply"]).optional(),
  page: z.string().max(300).default(""),
  referrer: z.string().max(300).default(""),
  website: z.literal("").default(""), // bot trap, distinct from the optional business URL
}).superRefine((a, ctx) => {
  const partnership = a.need === "partnership";
  const structured = !!(a.schemaVersion || a.industry || a.scope || a.detail || a.capacity || a.deadline || a.jobs.length);
  const error = (field: string, message: string) => ctx.addIssue({ code: "custom", path: [field], message });
  if (!validArea(a.city, a.country)) {
    ctx.addIssue({ code: "custom", path: ["city"], message: "Enter a city, country or area." });
  }
  if (a.need === "partnership" ? !!a.package : getPackage(a.package)?.need !== a.need) {
    ctx.addIssue({ code: "custom", path: ["package"], message: "Choose an available package." });
  }
  if (a.trade === OTHER_TRADE && !validIndustry(a.industry)) error("industry", "Tell us what your business does.");
  if (a.trade !== OTHER_TRADE && a.industry) error("trade", "Confirm your business type.");
  if (structured && !partnership) {
    if (a.trade !== OTHER_TRADE) error("industry", "Describe your business.");
    for (const [field, message] of Object.entries(scopeErrors(a))) {
      if (message) error(field, message);
    }
    if (a.site && !allowsSite(a.package, a.detail)) error("site", "This service does not need a website address.");
  }
  if (partnership && (a.scope || a.detail || a.deadline)) error("package", "Review your service selection.");
  if (!partnership && a.capacity) error("capacity", "Capacity applies to a partnership only.");
  const trade = trades.find(item => item.name === a.trade);
  if (a.jobs.length && (!partnership || new Set(a.jobs).size !== a.jobs.length || a.jobs.some(job => !trade?.jobs.includes(job)))) {
    error("jobs", "Choose jobs for your current business type.");
  }
  if ((a.goals || (!partnership && (!structured || requiresBrief(a)))) && !validBrief(a.goals)) {
    error("goals", "Describe your project in your own words.");
  }
  const country = a.country || inferCountry(a.city);
  if (partnership && !validRevenue(country, a.revenue) && (structured || a.revenue !== legacyRange(country))) {
    ctx.addIssue({ code: "custom", path: ["revenue"], message: "Choose a monthly revenue range for your country." });
  }
}).transform(a => {
  const country = a.country || inferCountry(a.city);
  return { ...a, country, revenue: a.need === "partnership" ? a.revenue : "",
    whatsapp: !country || country === "United States" ? "" : a.whatsapp };
});

type Application = z.infer<typeof applicationSchema>;
export type SavedApplication = { id: string; version?: Timestamp; receipt: ApplicationReceipt };
export const mailQueue = "applicationNotifications";
export const audiences = ["team", "applicant"] as const;

function leadData(a: Application) {
  const software = a.need === "software";
  const selection = getPackage(a.package);
  const area = displayArea(a.city, a.country);
  const revenue = a.need === "partnership" ? a.revenue : "";
  const local = localCurrency(a.country);
  const currency = local && revenue.startsWith(local + " ") ? local : a.country === "United Kingdom" ? "GBP" : "USD";
  const replyBy = !a.country || a.country === "United States" || !a.whatsapp ? "Email" : "WhatsApp";
  const business = a.industry || a.trade;
  const service = selection ? (software ? "Software only" : "Individual service") + " — " + selection.name : "Growth Partnership";
  const notes = [
    `Need: ${service}`,
    `Business type: ${business}`,
    `Location: ${area}`,
    revenue && `Monthly revenue: ${revenue}`,
    a.scope && `Project scope: ${scopeSummary(a)}`,
    a.jobs.length > 0 && `Jobs wanted: ${a.jobs.join(", ")}`,
    a.capacity && `Capacity: ${a.capacity}`,
    a.deadline && `Requested date: ${a.deadline}`,
    a.site && `Current website: ${a.site}`,
    `Reply by: ${replyBy === "WhatsApp" ? "WhatsApp (email as backup)" : "Email"}`,
    `Form placement: ${a.placement ?? "unknown"}`,
    a.goals && (software ? "Software brief:" : selection ? "Project brief:" : "Additional notes:"),
    a.goals,
  ].filter(Boolean).join("\n");

  // Revenue is business turnover, never the marketing budget or a qualification threshold.
  const score = scoreLead({ service, company: business, message: notes });
  return {
    kind: "application", source: "form", status: "new", bookable: false,
    score: score.score, scoreReason: score.reason, flags: score.flags,
    nextStep: `Review the ${selection ? "project brief" : "partnership request"} and reply by ${replyBy} if suitable.`,
    aiSummary: `${business} in ${area}. ${service}.`,
    contact: { name: a.name, email: a.email, phone: replyBy === "WhatsApp" ? a.whatsapp : undefined },
    business: {
      name: business, trade: business, industry: a.industry || undefined, service, city: a.city, country: a.country,
      currency,
      website: a.site || undefined, revenue: revenue || undefined,
    },
    goal: { notes, scope: a.scope || undefined, detail: a.detail || undefined, jobs: a.jobs.length ? a.jobs : undefined,
      deadline: a.deadline || undefined, capacity: a.capacity || undefined },
    context: { pageUrl: a.page, referrer: a.referrer.split(/[?#]/, 1)[0], placement: a.placement ?? "unknown",
      consent: true, replyBy, scoredBy: "rules", points: String(score.points) },
    createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp(),
  };
}

// A single atomic create records the lead and both delivery obligations. A client retry
// after a lost response or an ambiguous timeout must never overwrite a staff edit.
export async function saveApplication(a: Application, uid: string): Promise<SavedApplication | null> {
  if (!firestoreReady()) throw new Error("Storage unavailable");
  const db = adminDb();
  const id = "application_" + a.submissionId;
  const ref = db.collection("leads").doc(id);
  // Only compare actual answers. Entry routes and referral information can
  // legitimately change when the applicant signs in again or reloads.
  const answers = {
    need: a.need, package: a.package, trade: a.trade, industry: a.industry, city: a.city, country: a.country,
    revenue: a.revenue, scope: a.scope, detail: a.detail, jobs: [...a.jobs].sort(), goals: a.goals, site: a.site,
    deadline: a.deadline, capacity: a.capacity, name: a.name, email: a.email, whatsapp: a.whatsapp, consent: a.consent,
  };
  const fingerprint = createHash("sha256").update(JSON.stringify(answers)).digest("hex");
  const label = randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase();
  const publicFields = { receiptReference: "JS-" + label.slice(0, 5) + "-" + label.slice(5), receiptService: a.package || "partnership" };
  const batch = db.batch();
  batch.create(ref, { ...leadData(a), ...publicFields, applicantUid: uid, applicationDigest: fingerprint });
  for (const audience of audiences) {
    batch.create(db.collection(mailQueue).doc(id + "_" + audience), {
      leadId: id, audience, state: "pending", attempts: 0, dueAt: Timestamp.now(),
    });
  }
  try {
    const writes = await withTimeout(batch.commit(), 6500, "Saving application");
    const version = writes[0].writeTime;
    return { id, version, receipt: receiptFields({ ...publicFields, createdAt: version.toDate().toISOString() }) };
  } catch (error) {
    if ((error as { code?: number })?.code !== 6) throw error; // Firestore ALREADY_EXISTS
    const doc = await withTimeout(ref.get(), 2500, "Checking application receipt");
    if (!doc.exists) throw error;
    if (doc.get("applicantUid") !== uid || doc.get("applicationDigest") !== fingerprint) return null;
    return { id, receipt: storedReceipt(doc) };
  }
}

function storedReceipt(doc: FirebaseFirestore.DocumentSnapshot) {
  return receiptFields({ receiptReference: doc.get("receiptReference"), receiptService: doc.get("receiptService"),
    createdAt: doc.createTime?.toDate().toISOString() });
}

export async function findApplicationReceipt(uid: string, attempt: string) {
  const ref = adminDb().collection("leads").doc("application_" + attempt);
  const doc = await withTimeout(ref.get(), 3500, "Checking saved application");
  return doc.exists && doc.get("kind") === "application" && doc.get("applicantUid") === uid ? storedReceipt(doc) : null;
}
