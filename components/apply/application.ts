// One application vocabulary and delivery contract for the inline and dedicated forms.
export type Placement = "home" | "band" | "article" | "area" | "contact" | "apply";
export type Need = "partnership" | "software" | "package";
export type Data = {
  need: Need; package: string; trade: string; industry: string; country: string; city: string; revenue: string;
  scope: string; detail: string; site: string; goals: string; jobs: string[]; deadline: string; capacity: string;
  name: string; email: string; whatsapp: string; consent: boolean;
};
export const empty: Data = {
  need: "partnership", package: "", trade: "", industry: "", country: "", city: "", revenue: "",
  scope: "", detail: "", site: "", goals: "", jobs: [], deadline: "", capacity: "",
  name: "", email: "", whatsapp: "", consent: false,
};
export const OTHER_TRADE = "Other service business";
export type Errors = Partial<Record<keyof Data, string>>;
export type Status = "idle" | "loading" | "success" | "failed";

/* Furniture first: the highest-value partners. Cleaners and others are welcome when the volume is there.
   `art` is an approved trade picture (docs/ILLUSTRATION-DECISIONS.md); `jobs` are the one-tap starters. */
export const ART = "/illustrations/";
export const trades: { name: string; short: string; art?: string; jobs: string[] }[] = [
  { name: "Furniture, joinery and wardrobes", short: "Furniture and joinery", art: "industry-examples/furniture.png", jobs: ["Fitted wardrobes", "Media walls", "Made-to-order furniture"] },
  { name: "Fitted kitchens", short: "Fitted kitchens", art: "industry-examples/kitchen.png", jobs: ["Full kitchens", "Kitchen islands", "Utility rooms"] },
  { name: "Interior design", short: "Interior design", art: "industry-examples/interior.png", jobs: ["Whole-home projects", "Single rooms", "Offices and shops"] },
  { name: "Curtains and blinds", short: "Curtains and blinds", art: "industry-examples/curtains.png", jobs: ["Made-to-measure curtains", "Shutters", "Blinds for offices"] },
  { name: "Building and renovation", short: "Building and renovation", art: "industry-examples/trades.png", jobs: ["Extensions", "Loft conversions", "Bathrooms"] },
  { name: "Removals", short: "Removals", art: "industry-examples/removals.png", jobs: ["House moves", "Office moves", "Long-distance moves"] },
  { name: "Cleaning", short: "Cleaning", art: "industry-examples/cleaning.png", jobs: ["Regular home cleaning", "End of tenancy", "Office contracts"] },
  { name: OTHER_TRADE, short: "Another service", jobs: ["Larger projects", "Regular contracts", "Commercial jobs"] },
];
export const countries = ["United Kingdom", "United States", "United Arab Emirates", "Another country"];
export const NOT_TRADING = "Not trading yet";
export const bands = (country: string) => {
  const c = country === "United Kingdom" ? "£" : "$";
  return [NOT_TRADING, `Under ${c}5,000 a month`, `${c}5,000 to under ${c}20,000 a month`, `${c}20,000 to ${c}50,000 a month`, `Over ${c}50,000 a month`];
};
/* The question already says monthly, so the choices leave it out; the dashboard gets the full wording. */
export const short = (band: string) => band.replace(" a month", "");
export const isUS = (country: string) => country === "United States";

// A local estimate is an alternative to dollar ranges. Never convert turnover
// into a marketing budget, a fee, or a country-specific eligibility threshold.
const euroMarkets = new Set([
  "Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Estonia", "Finland", "France",
  "Germany", "Greece", "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta",
  "Netherlands", "Portugal", "Slovakia", "Slovenia", "Spain",
]);
export function localCurrency(country: string) {
  if (country === "United Arab Emirates") return "AED";
  if (country === "Canada") return "CAD";
  if (country === "Pakistan") return "PKR";
  if (euroMarkets.has(country)) return "EUR";
  return null;
}

export function validRevenue(country: string, revenue: string) {
  if (bands(country).includes(revenue)) return true;
  const currency = localCurrency(country);
  return !!currency && revenue.startsWith(currency + " ") &&
    /^[A-Z]{3} (?:0|[1-9]\d{0,11}) a month$/.test(revenue);
}

// Keep validation identical in the browser and the intake API. Check useful
// content rather than requiring people to pad short answers with extra text.
function hasWords(value: string, minimum: number) {
  const words = value.normalize("NFKC").toLowerCase().trim();
  const letters = words.match(/\p{L}/gu) ?? [];
  if (letters.length < minimum || /^(?:https?:\/\/|www\.)\S+$/iu.test(words)) return false;
  return !/(.)\1{5,}/u.test(words) && !/^(.{1,32}?)(?:[\s.,-]*\1){2,}[\s.,-]*$/u.test(words);
}
export const validBrief = (value: string) => value.trim().length <= 3000 && hasWords(value, 3);
export const validIndustry = (value: string) => value.trim().length <= 120 && hasWords(value, 2);
export const validName = (value: string) => value.trim().length <= 120 &&
  /^[\p{L}\p{M}\p{Zs}‌‍.'’·-]+$/u.test(value.trim()) && hasWords(value, 1);
export function validWhatsapp(value: string) {
  const text = value.trim();
  if (!text) return true;
  const digits = text.replace(/\D/g, "");
  return text.length <= 40 && /^\+[1-9][\d .()-]*\d$/.test(text) &&
    /^\d{8,15}$/.test(digits) && !/^(\d)\1+$/.test(digits) && !/[()]/.test(text.replace(/\(\d{1,5}\)/g, ""));
}
export const validCapacity = (value: string) => !value.trim() || (value.trim().length <= 120 &&
  (/^\d{1,6}$/.test(value.trim()) || hasWords(value, 2)));
export function validDeadline(value: string) {
  if (!value) return true;
  const stamp = Date.parse(value);
  return /^\d{4}-\d\d-\d\d$/.test(value) && Number.isFinite(stamp) &&
    new Date(stamp).toISOString().slice(0, 10) === value && value >= new Date().toISOString().slice(0, 10);
}

export function validSite(value: string) {
  const site = value.trim();
  if (!site) return true;
  if (site.length > 300 || /[\s\\]/.test(site) || /^(?!https?:\/\/)\w+:\/\//i.test(site) || /^(?:https?:\/\/)?\//i.test(site)) return false;
  try {
    const url = new URL(/^https?:\/\//i.test(site) ? site : "https://" + site);
    const labels = url.hostname.split(".");
    return !url.username && !url.password && url.hostname.length <= 253 && labels.length > 1 &&
      /^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(labels[labels.length - 1]) &&
      labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label));
  } catch { return false; }
}

declare global { interface Window { dataLayer?: Record<string, unknown>[] } }
export const track = (event: string, placement: Placement) => { try { (window.dataLayer ||= []).push({ event, channel: "form", placement }); } catch { /* analytics is optional */ } };

export type ApplicationReceipt = { reference: string; service: string; receivedAt: string };
export type SubmissionResult = { ok: true; receipt: ApplicationReceipt } | { ok: false; message: string; field?: keyof Data; login?: boolean };

export function receiptTime(iso: string) {
  return Number.isFinite(Date.parse(iso))
    ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(new Date(iso)) + " UTC"
    : "Date unavailable";
}

// A tab keeps only an opaque marker for an uncertain save. This is neither a
// credential nor a draft. The server must verify the signed-in owner on lookup.
const pendingKey = "jadeed.pending-application";
let transientAttempt = "";
export function pendingApplicationAttempt() {
  try { return window.sessionStorage.getItem(pendingKey) || transientAttempt; }
  catch { return transientAttempt; }
}
export function clearApplicationAttempt() {
  transientAttempt = "";
  try { window.sessionStorage.removeItem(pendingKey); } catch { /* Storage may be disabled. */ }
}
function rememberAttempt(id: string) {
  transientAttempt = id;
  try { window.sessionStorage.setItem(pendingKey, id); } catch { /* Same-tab retries still work. */ }
}
function readReceipt(value: unknown): ApplicationReceipt | null {
  const r = value as Partial<ApplicationReceipt> | null;
  if (!r || typeof r.reference !== "string" || !/^JS-[A-Z0-9]{5}-[A-Z0-9]{5}$/.test(r.reference) ||
    typeof r.service !== "string" || !r.service || typeof r.receivedAt !== "string" ||
    !Number.isFinite(Date.parse(r.receivedAt))) return null;
  return { reference: r.reference, service: r.service, receivedAt: r.receivedAt };
}

export async function checkApplicationAttempt(id: string, signal: AbortSignal) {
  const res = await fetch("/api/apply", { headers: { "X-Application-Attempt": id }, cache: "no-store", signal });
  if (res.status === 401 || res.status === 403) return "login";
  if (!res.ok) return "unavailable";
  const body = await res.json();
  if (body.ok === true && body.saved === false) return "missing";
  return readReceipt(body.receipt) ?? "unavailable";
}

function submissionId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  // Local previews over HTTP can lack randomUUID but still support getRandomValues.
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
}

export async function postApplication(data: Data, placement: Placement, honeypot: string,
  id = submissionId()): Promise<SubmissionResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch("/api/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        ...data, schemaVersion: 2, submissionId: id, revenue: data.need === "partnership" ? data.revenue : "",
        website: honeypot, placement, page: window.location.pathname.slice(0, 300),
        referrer: document.referrer.split(/[?#]/, 1)[0].slice(0, 300),
      }),
    });
    const body = await res.json().catch(() => null);
    const receipt = readReceipt(body?.receipt);
    if (res.ok && body?.ok === true && body.saved === true && receipt) {
      track("lead", placement);
      return { ok: true, receipt };
    }
    if (res.status === 422) {
      const fields = body?.issues?.fieldErrors ?? {};
      const field = (Object.keys(empty) as (keyof Data)[]).find(key => fields[key]?.length);
      return { ok: false, field, message: "Please check your details and try again." };
    }
    if (res.status === 401 || res.status === 403) {
      return { ok: false, login: true, message: "Sign in again with the same verified email, then return here and retry. Your answers are still on this page." };
    }
    if (res.status === 429) {
      const minutes = Math.max(1, Math.ceil(Number(res.headers.get("Retry-After") || 600) / 60));
      return { ok: false, message: "Too many attempts. Try again in " + minutes + (minutes === 1 ? " minute" : " minutes") + " or contact us directly." };
    }
    if (res.status === 409) return { ok: false, message: "We have a different version of this application. Contact us directly to update it." };
    return { ok: false, message: "We couldn’t confirm receipt. Your answers are here. Try again or contact us directly." };
  } catch {
    return { ok: false, message: controller.signal.aborted
      ? "We couldn’t confirm the save in time. Retry with the same answers to avoid a duplicate."
      : "We couldn’t confirm receipt. Check your connection and try again." };
  } finally {
    clearTimeout(timer);
  }
}

// An uncertain save keeps the same key across reloads and edits. The server
// resolves an identical replay or returns a conflict, never overwrites a lead.
export function createApplicationSender() {
  let pending: Promise<SubmissionResult> | undefined;
  return (data: Data, placement: Placement, honeypot: string) => {
    if (pending) return pending;
    const clean = {
      ...data, name: data.name.trim(), email: data.email.trim().toLowerCase(), whatsapp: isUS(data.country) ? "" : data.whatsapp.trim(),
      city: data.city.trim(), site: data.site.trim(), goals: data.goals.trim(),
      revenue: data.need === "partnership" ? data.revenue : "",
    };
    const id = pendingApplicationAttempt() || submissionId();
    rememberAttempt(id);
    pending = postApplication(clean, placement, honeypot, id).then(result => {
      if ((result.ok || result.field) && pendingApplicationAttempt() === id) clearApplicationAttempt();
      return result;
    }).finally(() => { pending = undefined; });
    return pending;
  };
}
