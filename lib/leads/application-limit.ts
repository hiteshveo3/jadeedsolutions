import { adminDb, withTimeout } from "@/lib/firebase/admin";

// A small, bounded window shared across application workers. One document per
// account, no email or answers. Retrying an uncertain save reuses the same slot.
const interval = 10 * 60 * 1000;
type Slot = { id: string; at: number };
type Reservation = true | { retryAfter: number };
const checking = new Map<string, Promise<Reservation>>();

// Coalesce simultaneous clicks in this worker before taking a Firestore lock.
// The transaction still arbitrates across workers and different submissions.
export function reserveApplication(uid: string, submissionId: string, withinIpLimit: boolean, retryAfter: number) {
  const key = uid + ":" + submissionId;
  const active = checking.get(key);
  if (active) return active;
  const attempt = reserve(uid, submissionId, withinIpLimit, retryAfter).finally(() => checking.delete(key));
  checking.set(key, attempt);
  return attempt;
}

async function reserve(uid: string, submissionId: string, withinIpLimit: boolean, retryAfter: number): Promise<Reservation> {
  const db = adminDb();
  const counter = db.collection("users").doc(uid).collection("limits").doc("applications");
  return withTimeout(db.runTransaction<Reservation>(async tx => {
    const snapshot = await tx.get(counter);
    const now = Date.now();
    const slots = ((snapshot.get("slots") ?? []) as Slot[]).filter(slot => slot.at > now - interval);
    if (slots.some(slot => slot.id === submissionId)) return true;
    if (!withinIpLimit || slots.length >= 6) {
      const accountWait = slots.length >= 6 ? Math.ceil((slots[0].at + interval - now) / 1000) : 0;
      return { retryAfter: Math.max(1, accountWait, withinIpLimit ? 0 : retryAfter) };
    }
    tx.set(counter, { slots: [...slots, { id: submissionId, at: now }] });
    return true;
  }), 3000, "Application quota");
}
