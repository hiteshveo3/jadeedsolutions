import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";
import { partnership } from "@/lib/partnership";
import { pkToday } from "@/lib/utils";

/* Statements and invoice drafting (server only, from Jadeed Marketing; never exported from a
   "use server" file, because it does no access checks of its own). Callers: the admin's
   workspace actions and the daily cron.

   The order is: paid + qualified job → monthly STATEMENT (the client has a few days to say a
   line is wrong; silence counts as acceptance) → INVOICE, drafted only from accepted lines. */

const db = () => adminDb();
const now = () => FieldValue.serverTimestamp();

async function nextInvoiceNumber() {
  const ref = db().collection("settings").doc("counters");
  const year = pkToday().slice(0, 4);
  const n = await db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const next = Number(snap.get(`invoice${year}`) ?? 0) + 1;
    tx.set(ref, { [`invoice${year}`]: next }, { merge: true });
    return next;
  });
  return `JS-${year}-${String(n).padStart(4, "0")}`;
}

const addDays = (date: string, days: number) => new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** Jobs from before qualification existed have no value; they count as qualified. */
const isQualified = (doc: FirebaseFirestore.QueryDocumentSnapshot) => (doc.get("qualification") ?? "qualified") === "qualified";

/**
 * Puts every paid, qualified customer that isn't on a statement or invoice yet into a new
 * statement for the client. Returns null when there is nothing to list.
 */
export async function createStatementFor(clientId: string, by: string): Promise<string | null> {
  const clientRef = db().collection("clients").doc(clientId);
  const [client, paid] = await Promise.all([clientRef.get(), clientRef.collection("results").where("status", "==", "paid").get()]);
  const open = paid.docs.filter((doc) => !doc.get("invoiceId") && !doc.get("statementId") && !doc.get("disputed") && isQualified(doc) && Number(doc.get("feeCents") ?? 0) > 0);
  if (!client.exists || !open.length) return null;
  const today = pkToday();
  const lines = open
    .map((doc) => ({
      resultId: doc.id,
      customer: String(doc.get("customer")),
      ...(doc.get("service") ? { service: String(doc.get("service")) } : {}),
      paidOn: String(doc.get("paidOn")),
      paidCents: Number(doc.get("paidCents") ?? 0),
      feeCents: Number(doc.get("feeCents") ?? 0),
      ...(doc.get("proofRef") ? { proofRef: String(doc.get("proofRef")) } : {}),
    }))
    .sort((a, b) => a.paidOn.localeCompare(b.paidOn));
  const ref = db().collection("statements").doc();
  const batch = db().batch();
  batch.set(ref, {
    clientId,
    clientName: client.get("businessName"),
    period: today.slice(0, 7),
    lines,
    totalCents: lines.reduce((sum, line) => sum + line.feeCents, 0),
    currency: String(client.get("currency") ?? "GBP"),
    status: "sent",
    reviewUntil: addDays(today, partnership.statementReviewDays),
    createdBy: by,
    createdAt: now(),
    updatedAt: now(),
  });
  for (const doc of open) batch.update(doc.ref, { statementId: ref.id, updatedAt: now() });
  await batch.commit();
  return ref.id;
}

/** Statements nobody objected to within the review days become accepted. Returns the client ids touched. */
export async function autoAcceptDueStatements(): Promise<string[]> {
  const today = pkToday();
  const sent = await db().collection("statements").where("status", "==", "sent").get();
  const due = sent.docs.filter((doc) => String(doc.get("reviewUntil")) <= today);
  const batch = db().batch();
  for (const doc of due) batch.update(doc.ref, { status: "auto_accepted", updatedAt: now() });
  if (due.length) await batch.commit();
  return [...new Set(due.map((doc) => String(doc.get("clientId"))))];
}

/**
 * Drafts an invoice from the lines of accepted statements that are not invoiced yet (lines the
 * client disputed stay off it). Returns null when there is nothing to bill.
 */
export async function draftInvoiceFor(clientId: string, by: string): Promise<string | null> {
  const clientRef = db().collection("clients").doc(clientId);
  const [client, statements, paid] = await Promise.all([
    clientRef.get(),
    db().collection("statements").where("clientId", "==", clientId).get(),
    clientRef.collection("results").where("status", "==", "paid").get(),
  ]);
  const accepted = statements.docs.filter((doc) => doc.get("status") === "accepted" || doc.get("status") === "auto_accepted");
  const acceptedIds = new Set(accepted.map((doc) => doc.id));
  const open = paid.docs.filter((doc) => !doc.get("invoiceId") && !doc.get("disputed") && acceptedIds.has(String(doc.get("statementId"))) && Number(doc.get("feeCents") ?? 0) > 0);
  if (!client.exists || !open.length) return null;
  const currency = String(client.get("currency") ?? "GBP");
  const lines = open
    .map((doc) => ({
      resultId: doc.id,
      description: `${doc.get("customer")}${doc.get("service") ? ` · ${doc.get("service")}` : ""} · paid ${doc.get("paidOn")}`,
      baseCents: Number(doc.get("paidCents") ?? 0),
      feePercent: Number(doc.get("feePercent") ?? 10),
      amountCents: Number(doc.get("feeCents") ?? 0),
    }))
    .sort((a, b) => a.description.localeCompare(b.description));
  const periods = open.map((doc) => String(doc.get("paidOn")).slice(0, 7)).sort();
  const ref = db().collection("invoices").doc();
  const number = await nextInvoiceNumber();
  const batch = db().batch();
  batch.set(ref, {
    clientId,
    clientName: client.get("businessName"),
    number,
    period: periods.at(-1),
    lines,
    totalCents: lines.reduce((sum, line) => sum + line.amountCents, 0),
    currency,
    status: "draft",
    createdBy: by,
    createdAt: now(),
    updatedAt: now(),
  });
  for (const doc of open) batch.update(doc.ref, { invoiceId: ref.id, updatedAt: now() });
  // A statement is "invoiced" once none of its lines is still waiting (disputed lines don't block it).
  const used = new Set(open.map((doc) => String(doc.get("statementId"))));
  for (const statement of accepted) if (used.has(statement.id)) batch.update(statement.ref, { status: "invoiced", invoiceId: ref.id, updatedAt: now() });
  await batch.commit();
  return ref.id;
}
