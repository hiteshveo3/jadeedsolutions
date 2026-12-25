import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase/admin";
import { firebaseConfig } from "@/lib/firebase/config";
import { SESSION_MS, setSessionCookie } from "./session-cookie";

/** Gives the signed-in person a fresh session cookie, so a changed name shows at once (server actions
    only). The role still comes from their stored claims. False when Firebase refused: the change then
    shows after the next sign-in. */
export async function renewSession(uid: string): Promise<boolean> {
  try {
    const emulator = process.env.FIREBASE_AUTH_EMULATOR_HOST;
    const host = emulator ? `http://${emulator}/identitytoolkit.googleapis.com` : "https://identitytoolkit.googleapis.com";
    const response = await fetch(`${host}/v1/accounts:signInWithCustomToken?key=${firebaseConfig.apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: await adminAuth().createCustomToken(uid), returnSecureToken: true }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const { idToken } = (await response.json()) as { idToken?: string };
    if (!response.ok || !idToken) return false;
    setSessionCookie(await cookies(), await adminAuth().createSessionCookie(idToken, { expiresIn: SESSION_MS }));
    return true;
  } catch {
    return false;
  }
}
