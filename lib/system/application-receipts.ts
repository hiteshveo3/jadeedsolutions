import { adminDb } from "@/lib/firebase/admin";
import type { ApplicationReceipt } from "@/components/apply/application";
import { getPackage } from "@/components/apply/catalog";
import { plain } from "./data";
import { getSessionUser, serverRead } from "./session";

type ReceiptRecord = {
  kind?: string; createdAt?: string; goal?: { notes?: string };
  applicantUid?: string; receiptReference?: string; receiptService?: string;
};

// Older applications only had the structured opening lines from /api/apply.
export function isApplication(request: ReceiptRecord) {
  if (request.kind !== undefined) return request.kind === "application";
  return /^Need: (?:Growth Partnership|Software only(?: \(fixed price, build only\))?)\r?\nBusiness type: /.test(request.goal?.notes ?? "");
}

// Read the display label from the public catalogue, never from staff-editable
// fields or a free-text brief. Older receipts intentionally have less detail.
export function receiptFields(request: ReceiptRecord): ApplicationReceipt {
  const time = Date.parse(request.createdAt ?? "");
  const service = request.receiptService === "partnership" ? "Growth Partnership"
    : getPackage(request.receiptService ?? "")?.name;
  return {
    reference: /^JS-[A-Z0-9]{5}-[A-Z0-9]{5}$/.test(request.receiptReference ?? "") ? request.receiptReference! : "",
    service: service ?? "Application",
    receivedAt: Number.isFinite(time) ? new Date(time).toISOString() : "",
  };
}

/** Only a verified account can read its history. A changed email still finds
 * current records by UID. The email query is solely for pre-ownership records. */
export function applicationReceipts() {
  return serverRead(async () => {
    const user = await getSessionUser();
    if (!user?.emailVerified || !user.email || !user.uid) return null;
    const leads = adminDb().collection("leads");
    const [owned, legacy] = await Promise.all([
      leads.where("applicantUid", "==", user.uid)
        .select("kind", "createdAt", "receiptReference", "receiptService").get(),
      leads.where("contact.email", "==", user.email.trim().toLowerCase())
        .select("kind", "createdAt", "applicantUid", "receiptReference", "receiptService", "goal.notes").get(),
    ]);
    const receipts: ApplicationReceipt[] = [];
    for (const doc of owned.docs) {
      const request = plain<ReceiptRecord>(doc.data());
      if (request.kind === "application") receipts.push(receiptFields(request));
    }
    for (const doc of legacy.docs) {
      const request = plain<ReceiptRecord>(doc.data());
      if (request.applicantUid !== undefined || request.receiptReference !== undefined ||
          request.receiptService !== undefined || !isApplication(request)) continue;
      receipts.push(receiptFields(request));
    }
    return receipts.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt) || a.reference.localeCompare(b.reference));
  });
}
