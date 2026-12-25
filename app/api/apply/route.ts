import { after, NextResponse } from "next/server";
import { applicationSchema, attemptId, findApplicationReceipt, saveApplication } from "@/lib/leads/application";
import { reserveApplication } from "@/lib/leads/application-limit";
import { allow, clientIp, retrySeconds } from "@/lib/rate-limit";
import { getSessionUser } from "@/lib/system/session";

export const runtime = "nodejs";
export const maxDuration = 60;

const deny = (status: number, error: string) =>
  NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
const slowDown = (seconds: number) =>
  NextResponse.json({ error: "Please wait before trying again." }, {
    status: 429, headers: { "Cache-Control": "no-store", "Retry-After": String(seconds) },
  });

function sameOrigin(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const value = request.headers.get("origin");
  if (!value) return true; // Some clients omit Origin. A verified cookie is still required.
  try {
    const origin = new URL(value);
    return (origin.protocol === "https:" || origin.protocol === "http:") &&
      origin.host === (request.headers.get("host") ?? new URL(request.url).host);
  } catch { return false; }
}

// A recovery read never consumes a submission slot. The opaque attempt marker
// goes in a request header, never in the URL or the returned receipt.
export async function GET(request: Request) {
  if (!sameOrigin(request)) return deny(403, "Use the application page.");
  const attempt = attemptId.safeParse(request.headers.get("X-Application-Attempt"));
  if (!attempt.success) return deny(400, "Invalid attempt.");
  const ip = clientIp(request);
  if (ip && !allow("receipt:" + ip, 60, 60_000)) return slowDown(retrySeconds("receipt:" + ip));
  const user = await getSessionUser();
  if (!user?.emailVerified || !user.email) return deny(401, "Sign in to view your application.");
  const receipt = await findApplicationReceipt(user.uid, attempt.data).catch(() => undefined);
  if (receipt === undefined) return deny(503, "Unable to check your receipt. Try again.");
  return NextResponse.json({ ok: true, saved: !!receipt, receipt }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return deny(403, "Please submit from the application page.");
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return deny(415, "JSON required.");
  if (Number(request.headers.get("content-length")) > 32768) return deny(413, "Please shorten your application.");
  const ip = clientIp(request);
  // Coarse guard before Firebase. Shared networks and genuine retries need
  // more room than the six distinct applications allowed per account below.
  if (ip && !allow(`apply:attempts:${ip}`, 24, 10 * 60 * 1000)) return slowDown(retrySeconds(`apply:attempts:${ip}`));
  const user = await getSessionUser();
  if (!user) return deny(401, "Please sign in to continue.");
  if (!user.emailVerified || !user.email) return deny(403, "Please verify your email to apply.");
  const parsed = applicationSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    if (ip && !allow(`apply:invalid:${ip}`, 6, 10 * 60 * 1000)) return slowDown(retrySeconds(`apply:invalid:${ip}`));
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.flatten() }, { status: 422 });
  }

  if (parsed.data.email !== user.email.trim().toLowerCase()) {
    return deny(403, "Use the same account you signed in with to start your application.");
  }
  // Per-account capacity is shared across instances. A secondary local IP cap
  // allows more than one verified business to apply from a shared connection.
  const withinIpLimit = !ip || allow(`apply:${ip}`, 12, 10 * 60 * 1000);
  const allowed = await reserveApplication(user.uid, parsed.data.submissionId, withinIpLimit, retrySeconds(`apply:${ip}`)).catch(() => undefined);
  if (allowed === undefined) return deny(503, "Could not confirm your application. Please retry.");
  if (allowed !== true) return slowDown(allowed.retryAfter);

  const saved = await saveApplication(parsed.data, user.uid).catch(() => undefined);
  if (saved === undefined) {
    return NextResponse.json({ error: "Could not confirm your application. Please retry." }, { status: 503 });
  }
  if (saved === null) {
    return NextResponse.json({ error: "This submission already has different details." }, { status: 409 });
  }

  // Delivery is durable at this point. The daily job also recovers interrupted workers.
  const processSaved = async () => {
    const { processApplication } = await import("@/lib/leads/application-notifications");
    await processApplication(saved);
  };
  const interrupted = () => console.error("[apply] Background processing interrupted. Unsent notifications remain queued.");
  try { after(() => processSaved().catch(interrupted)); }
  catch { interrupted(); }
  return NextResponse.json({ ok: true, saved: true, receipt: saved.receipt }, { headers: { "Cache-Control": "no-store" } });
}
