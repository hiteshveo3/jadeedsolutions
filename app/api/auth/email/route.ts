import { NextResponse } from "next/server";
import { z } from "zod";
import { adminAuth } from "@/lib/firebase/admin";
import { allow, clientIp, retrySeconds } from "@/lib/rate-limit";
import { authEmailReady, sendResetEmail, sendVerifyEmail } from "@/lib/system/auth-email";
import { safeNext } from "@/lib/system/safe-next";
import { sameOrigin } from "@/lib/system/same-origin";

export const runtime = "nodejs";

/* Sign-in emails: "forgot password" and "confirm your email". The answer to a reset is the same
   whether or not the address has an account. { fallback: true } asks the browser to use Firebase's
   own email, for servers where our email isn't set up. */

const input = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("reset"), email: z.string().trim().toLowerCase().email().max(200) }),
  z.object({ kind: z.literal("verify"), idToken: z.string().min(20).max(6000), next: z.string().max(400).optional() }),
]);

const slow = (key: string) => {
  const seconds = retrySeconds(key);
  return NextResponse.json({ error: seconds > 90 ? `Too many emails asked for. Try again in ${Math.ceil(seconds / 60)} minutes.` : "Too many emails asked for. Try again in a minute." }, { status: 429 });
};

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const parsed = input.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "That doesn't look like an email address." }, { status: 400 });
  const ipKey = `auth-email:ip:${clientIp(request) ?? "none"}`;
  if (!allow(ipKey, 12, 10 * 60_000)) return slow(ipKey);

  if (parsed.data.kind === "reset") {
    const key = `auth-email:reset:${parsed.data.email}`;
    if (!allow(key, 3, 10 * 60_000)) return slow(key);
    if (!authEmailReady()) return NextResponse.json({ fallback: true });
    return NextResponse.json((await sendResetEmail(parsed.data.email)) ? { ok: true } : { fallback: true });
  }

  let token;
  try {
    token = await adminAuth().verifyIdToken(parsed.data.idToken, true);
  } catch {
    return NextResponse.json({ error: "Your sign-in expired. Sign in again to continue." }, { status: 401 });
  }
  if (token.email_verified || !token.email) return NextResponse.json({ ok: true });
  const key = `auth-email:verify:${token.uid}`;
  if (!allow(key, 5, 30 * 60_000)) return slow(key);
  if (!authEmailReady()) return NextResponse.json({ fallback: true });
  try {
    return NextResponse.json((await sendVerifyEmail(token.email, safeNext(parsed.data.next))) ? { ok: true } : { fallback: true });
  } catch {
    return NextResponse.json({ fallback: true });
  }
}
