"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { allow } from "@/lib/rate-limit";
import { authEmailReady, sendResetEmail } from "@/lib/system/auth-email";
import { renewSession } from "@/lib/system/renew-session";
import { getSessionUser } from "@/lib/system/session";
import { setSessionCookie } from "@/lib/system/session-cookie";

/* "Your account": things people change about their own login. Every role, their own account only. */

type Result = { ok: true; note?: string } | { ok: false; error: string };

const again = { ok: false as const, error: "Your sign-in expired. Sign in again to continue." };

export async function saveMyName(value: string): Promise<Result> {
  const user = await getSessionUser();
  if (!user) return again;
  const name = z.string().trim().min(1).max(80).safeParse(value);
  if (!name.success) return { ok: false, error: "Enter your name." };
  if (!allow(`my-name:${user.uid}`, 10, 10 * 60_000)) return { ok: false, error: "That's a lot of changes. Try again in a few minutes." };
  try {
    await adminAuth().updateUser(user.uid, { displayName: name.data });
    await adminDb().collection("users").doc(user.uid).set({ name: name.data }, { merge: true });
    const shown = await renewSession(user.uid);
    revalidatePath("/app", "layout");
    return { ok: true, note: shown ? "Saved." : "Saved. It shows everywhere the next time you sign in." };
  } catch (error) {
    console.error("[account] name", error instanceof Error ? error.message : "failed");
    return { ok: false, error: "Couldn't save your name. Please try again." };
  }
}

/** For people who sign in with Google and want a password too: a link to choose one, to their own address. */
export async function emailMePasswordLink(): Promise<Result> {
  const user = await getSessionUser();
  if (!user?.email) return again;
  if (!allow(`my-password-link:${user.uid}`, 3, 10 * 60_000)) return { ok: false, error: "Already sent. Check your inbox, or try again in a few minutes." };
  if (!authEmailReady() || !(await sendResetEmail(user.email))) return { ok: false, error: "The email couldn't be sent. Please try again later." };
  return { ok: true, note: `Sent to ${user.email}. The link works once.` };
}

/** Ends every open session on every phone and computer, this one included. */
export async function signOutEverywhere(): Promise<Result> {
  const user = await getSessionUser();
  if (user) {
    try {
      await adminAuth().revokeRefreshTokens(user.uid);
    } catch {
      return { ok: false, error: "Couldn't sign you out everywhere. Please try again." };
    }
  }
  setSessionCookie(await cookies(), "");
  return { ok: true };
}
