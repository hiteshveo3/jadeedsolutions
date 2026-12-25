import { NextResponse } from "next/server";
import { z } from "zod";
import { allow, clientIp } from "@/lib/rate-limit";
import { giFit, giForm } from "@/lib/go-independent";

export const runtime = "nodejs";

/* Go Independent applications. Isolated from /api/contact: no lead scoring, no Jadeed AI,
   no emails. Until launch is approved it writes ONLY to the local Firestore emulator
   (collection goIndependentApplications). It reports success only after that write is
   confirmed; any other case is an error the form shows, with the visitor's answers kept. */

const values = <T extends readonly { value: string }[]>(list: T) => list.map((o) => o.value) as [string, ...string[]];

const schema = z.object({
  website: z.enum(values(giForm.website)),
  trade: z.enum(values(giForm.trade)),
  years: z.enum(values(giForm.years)),
  situation: z.enum(values(giForm.situation)),
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().min(6).max(40),
  email: z.string().trim().email().max(200),
  method: z.enum(values(giForm.contactMethod)),
  areas: z.string().trim().min(1).max(300),
  workLink: z.string().trim().max(300).optional().or(z.literal("")),
  consent: z.literal(true),
  /** One id per application, made in the browser: a retry overwrites the same record,
   *  so a save that completed after a timeout never becomes a duplicate. */
  submissionId: z.string().regex(/^[A-Za-z0-9-]{16,64}$/),
  page: z.string().max(300).optional(),
  /** Honeypot: people never fill it in. */
  company: z.string().max(0).optional().or(z.literal("")),
});

const unavailable = (status = 503) =>
  NextResponse.json({ ok: false, error: "unavailable" }, { status });

export async function POST(request: Request) {
  // Only the isolated test backend is allowed before launch approval.
  if (!process.env.FIRESTORE_EMULATOR_HOST) return unavailable();

  if (!allow(`go-independent:${clientIp(request) ?? "unknown"}`, 8, 10 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid", issues: parsed.error.flatten() }, { status: 422 });
  }
  const d = parsed.data;
  const fit = giFit(d);
  // Server-side guard: established websites go to the general enquiry route instead.
  if (fit === "website_exclusion") {
    return NextResponse.json({ ok: false, error: "website", redirect: "/contact" }, { status: 422 });
  }

  try {
    const { adminDb, withTimeout } = await import("@/lib/firebase/admin");
    const { FieldValue } = await import("firebase-admin/firestore");
    const ref = adminDb().collection("goIndependentApplications").doc(d.submissionId);
    await withTimeout(
      ref.set({
        website: d.website,
        trade: d.trade,
        years: d.years,
        situation: d.situation,
        fit,
        contact: { name: d.name, phone: d.phone, email: d.email.toLowerCase(), method: d.method },
        areas: d.areas,
        workLink: d.workLink || null,
        consentAt: new Date().toISOString(),
        page: d.page ?? "/go-independent",
        status: "new",
        createdAt: FieldValue.serverTimestamp(),
      }),
      4000,
      "Saving the application"
    );
    return NextResponse.json({ ok: true, stored: true, id: ref.id });
  } catch (error) {
    console.error("[go-independent] Save failed:", error instanceof Error ? error.message : error);
    return unavailable();
  }
}
