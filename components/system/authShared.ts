import { FirebaseError } from "firebase/app";
import type { User } from "firebase/auth";

/* Shared by the sign-in screen and "Your account": plain words for Firebase's error codes, the
   password rule, and swapping a Firebase sign-in for our own session cookie. */

export const MIN_PASSWORD = 8;

const MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "That email and password don't match.",
  "auth/invalid-login-credentials": "That email and password don't match.",
  "auth/user-not-found": "That email and password don't match.",
  "auth/wrong-password": "That email and password don't match.",
  "auth/email-already-in-use": "There's already an account with that email. Sign in instead.",
  "auth/account-exists-with-different-credential": "That email already has an account. Sign in the way you did before.",
  "auth/weak-password": `Use at least ${MIN_PASSWORD} characters.`,
  "auth/invalid-email": "That doesn't look like an email address.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this page and try again.",
  "auth/too-many-requests": "Too many tries. Please wait a minute and try again.",
  "auth/user-disabled": "This account is switched off. Message us and we'll look into it.",
  "auth/missing-email": "Enter your email address.",
  "auth/missing-password": "Enter your password.",
  "auth/network-request-failed": "No connection. Check your internet and try again.",
  "auth/user-token-expired": "Your sign-in expired. Sign in again to continue.",
  "auth/expired-action-code": "This link has expired. Ask for a new one.",
  "auth/invalid-action-code": "This link has already been used or has expired. Ask for a new one.",
};

/** Words for an error, or "" when the person closed the Google window themselves. */
export function authMessage(error: unknown) {
  if (error instanceof FirebaseError) {
    if (error.code === "auth/popup-closed-by-user" || error.code === "auth/cancelled-popup-request") return "";
    return MESSAGES[error.code] ?? "Something went wrong. Please try again.";
  }
  if (error instanceof TypeError) return MESSAGES["auth/network-request-failed"];
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export class NeedsVerification extends Error {}

/** Posts the Firebase sign-in to our server, which sets the role and the httpOnly session cookie. */
export async function openSession(user: User, fresh = false) {
  const post = async (force: boolean) => {
    const idToken = await user.getIdToken(force);
    const res = await fetch("/api/auth/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idToken }) });
    return { res, data: (await res.json().catch(() => ({}))) as { ok?: boolean; refresh?: boolean; error?: string; verify?: boolean } };
  };
  let { res, data } = await post(fresh);
  if (data.refresh) ({ res, data } = await post(true));
  if (data.verify) throw new NeedsVerification(data.error);
  if (!res.ok || !data.ok) throw new Error(data.error ?? "Couldn't sign you in. Please try again.");
}

/** A likely slip in the part after the @, for "Did you mean …?". */
const DOMAINS = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com", "icloud.com", "hotmail.co.uk", "yahoo.co.uk", "googlemail.com", "live.com"];
const SLIPS: Record<string, string> = { "gmail.co": "gmail.com", "gmail.con": "gmail.com", "hotmail.co": "hotmail.com", "outlook.co": "outlook.com", "yahoo.co": "yahoo.com", "icloud.co": "icloud.com" };

export function emailSuggestion(email: string): string | null {
  const [name, domain, extra] = email.trim().toLowerCase().split("@");
  if (!name || !domain || extra !== undefined || DOMAINS.includes(domain)) return null;
  if (SLIPS[domain]) return `${name}@${SLIPS[domain]}`;
  const near = DOMAINS.find((d) => Math.abs(d.length - domain.length) <= 1 && oneSlip(d, domain));
  return near ? `${name}@${near}` : null;
}

/** One letter missing, extra, wrong or swapped with its neighbour. */
function oneSlip(a: string, b: string) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const rest = (x: string, n: number) => x.slice(i + n);
  return rest(a, 1) === rest(b, 1) || rest(a, 1) === rest(b, 0) || rest(a, 0) === rest(b, 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(a, 2) === rest(b, 2));
}
