"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, InfoCircle, TickCircle, Warning2 } from "@/components/glyphs";
import { giFit, giForm, giQuestions, type GiStep1 } from "@/lib/go-independent";

type Stage = number | "excluded" | "done"; // 0–3 questions, 4 contact details
const TOTAL = 5;
const emptyAnswers: GiStep1 = { website: "", trade: "", years: "", situation: "" };
const emptyContact = { name: "", phone: "", email: "", method: "", areas: "", workLink: "", consent: false, company: "" };
const methodPhrase: Record<string, string> = { phone: "by phone", whatsapp: "on WhatsApp", email: "by email" };

/* A short conversation: one question per screen, website first (an established business
   website is the one exclusion). Native radio inputs, so arrow keys, Tab and screen
   readers behave as expected. Success shows only after the server confirms the save. */
export function ApplyForm() {
  const [stage, setStage] = useState<Stage>(0);
  const [answers, setAnswers] = useState<GiStep1>(emptyAnswers);
  const [c, setC] = useState(emptyContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "limited">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  // Same id on every retry of this application, so it can only ever be stored once.
  const submissionId = useRef("");

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [stage]);

  const fit = giFit(answers);

  function continueFrom(i: number) {
    const key = giQuestions[i].key;
    if (!answers[key]) {
      setErrors({ [key]: "Please choose an answer." });
      return;
    }
    setErrors({});
    if (key === "website" && answers.website === "established") setStage("excluded");
    else setStage(i + 1);
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!c.name.trim()) e.name = "Please enter your name.";
    if (!c.phone.trim()) e.phone = "Please enter a phone number.";
    else if (c.phone.replace(/[^\d]/g, "").length < 10) e.phone = "Please enter a full UK phone number.";
    if (!c.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) e.email = "Please enter an email address like name@example.com.";
    if (!c.method) e.method = "Please choose how we should contact you.";
    if (!c.areas.trim()) e.areas = "Please tell us the areas you cover.";
    if (!c.consent) e.consent = "Please confirm so we can contact you about your application.";
    return e;
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`gi-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    if (!submissionId.current) submissionId.current = crypto.randomUUID();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch("/api/go-independent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, ...c, submissionId: submissionId.current, page: window.location.pathname }),
        signal: controller.signal,
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; stored?: boolean };
      if (res.ok && data.ok && data.stored) {
        setStatus("idle");
        setStage("done");
      } else {
        setStatus(res.status === 429 ? "limited" : "failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      clearTimeout(timer);
    }
  }

  const step = typeof stage === "number" ? stage : null;

  return (
    <div className="gi-card p-6 sm:p-8">
      {step !== null ? <Progress current={step + 1} /> : null}

      {step !== null && step < 4 ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            continueFrom(step);
          }}
          noValidate
        >
          <Question
            index={step}
            value={answers[giQuestions[step].key]}
            error={errors[giQuestions[step].key]}
            headingRef={headingRef}
            onChange={(v) => {
              setAnswers({ ...answers, [giQuestions[step].key]: v });
              setErrors({});
            }}
          />
          {step >= 1 && answers[giQuestions[step].key] && fit === "manual_review" ? (
            <p className="mt-4 flex gap-2.5 rounded-[8px] bg-[#eef3e8] p-3.5 text-[14px] leading-relaxed" role="status">
              <InfoCircle size={20} variant="Linear" color="#111827" className="shrink-0" />
              We&apos;ll review this one by hand. You can still apply.
            </p>
          ) : null}
          <div className="mt-7 flex items-center gap-3">
            {step > 0 ? <BackButton onClick={() => setStage(step - 1)} /> : null}
            <button type="submit" className="gi-btn gi-btn-primary ml-auto">
              <span>Continue</span>
              <span className="gi-chip">
                <ArrowRight size={36} variant="Linear" color="#111827" />
              </span>
            </button>
          </div>
        </form>
      ) : null}

      {stage === "excluded" ? (
        <div>
          <h3 ref={headingRef} tabIndex={-1} className="text-[20px] outline-none">
            Go Independent isn&apos;t the right route for you
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-[#5b6270]">
            It&apos;s for owners starting without a business website. As you already have one, our general enquiry is the better fit: we&apos;ll
            look at your site and talk about what would help. Nothing you&apos;ve entered has been saved.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="/contact" className="gi-btn gi-btn-primary">
              <span>Go to general enquiry</span>
              <span className="gi-chip">
                <ArrowRight size={36} variant="Linear" color="#111827" />
              </span>
            </a>
            <BackButton onClick={() => setStage(0)} label="Change my answer" />
          </div>
        </div>
      ) : null}

      {stage === 4 ? (
        <form onSubmit={submit} noValidate aria-busy={status === "sending"}>
          <h3 ref={headingRef} tabIndex={-1} className="mt-5 text-[20px] outline-none">
            How can we reach you?
          </h3>
          <div className="mt-5 space-y-4">
            <Field id="name" label="Full name" error={errors.name}>
              <input id="gi-name" className="gi-input" autoComplete="name" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} {...invalid("name", errors)} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label="Phone" error={errors.phone}>
                <input id="gi-phone" className="gi-input" type="tel" autoComplete="tel" value={c.phone} onChange={(e) => setC({ ...c, phone: e.target.value })} {...invalid("phone", errors)} />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input id="gi-email" className="gi-input" type="email" autoComplete="email" value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} {...invalid("email", errors)} />
              </Field>
            </div>
            <fieldset aria-describedby={errors.method ? "gi-method-err" : undefined}>
              <legend className="gi-label">Best way to reach you</legend>
              <div className="grid grid-cols-3 gap-2">
                {giForm.contactMethod.map((o, i) => (
                  <label key={o.value} className="gi-option justify-center">
                    <input
                      id={i === 0 ? "gi-method" : undefined}
                      type="radio"
                      name="gi-method"
                      value={o.value}
                      checked={c.method === o.value}
                      onChange={() => setC({ ...c, method: o.value })}
                      className="gi-radio"
                    />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
              {errors.method ? <ErrorText id="gi-method-err">{errors.method}</ErrorText> : null}
            </fieldset>
            <Field id="areas" label="Areas you cover" error={errors.areas}>
              <input id="gi-areas" className="gi-input" placeholder="For example Croydon, Sutton, Bromley" value={c.areas} onChange={(e) => setC({ ...c, areas: e.target.value })} {...invalid("areas", errors)} />
            </Field>
            <Field id="workLink" label="A link to your work (optional)">
              <input id="gi-workLink" className="gi-input" inputMode="url" placeholder="Instagram, Facebook or a directory profile" value={c.workLink} onChange={(e) => setC({ ...c, workLink: e.target.value })} />
            </Field>
            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" value={c.company} onChange={(e) => setC({ ...c, company: e.target.value })} />
            <div>
              <label className="flex cursor-pointer gap-3 text-[14px] leading-relaxed">
                <input id="gi-consent" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[#111827]" checked={c.consent} onChange={(e) => setC({ ...c, consent: e.target.checked })} {...invalid("consent", errors)} />
                <span>
                  Jadeed Solutions may contact me about this application. I&apos;ve read how my details are used (below and in the{" "}
                  <a href="/privacy" target="_blank" rel="noopener" className="underline underline-offset-2">
                    privacy policy
                  </a>
                  ).
                </span>
              </label>
              {errors.consent ? <ErrorText id="gi-consent-err">{errors.consent}</ErrorText> : null}
            </div>
          </div>

          {status === "failed" || status === "limited" ? (
            <div role="alert" className="mt-5 flex gap-3 rounded-[8px] border border-[#e8b4b4] bg-[#fbebeb] p-4 text-[14px] leading-relaxed">
              <Warning2 size={20} variant="Linear" color="#8a1c1c" className="shrink-0" />
              <span>
                <strong className="block">We couldn&apos;t confirm your application.</strong>
                {status === "limited"
                  ? "There have been too many attempts from this connection. Your answers are still here; please try again in about ten minutes."
                  : "Your answers are still here. Please try again in a moment; it won't be sent twice."}
              </span>
            </div>
          ) : null}

          <div className="mt-6 flex items-center gap-3">
            <BackButton onClick={() => setStage(3)} disabled={status === "sending"} />
            <button type="submit" disabled={status === "sending"} className="gi-btn gi-btn-primary ml-auto">
              <span>{status === "sending" ? "Sending…" : status === "failed" || status === "limited" ? "Try again" : "Send application"}</span>
              <span className="gi-chip">
                {status === "sending" ? <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#111827]" aria-hidden="true"><span className="gi-spinner" /></span> : <ArrowRight size={36} variant="Linear" color="#111827" />}
              </span>
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {status === "sending" ? "Sending your application." : ""}
          </p>
        </form>
      ) : null}

      {stage === "done" ? (
        <div>
          <TickCircle size={32} variant="Linear" color="#111827" />
          <h3 ref={headingRef} tabIndex={-1} className="mt-3 text-[22px] outline-none">
            Thanks, {c.name.trim().split(/\s+/)[0]}. Your application is in.
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-[#5b6270]">
            We&apos;ll contact you {methodPhrase[c.method] ?? "soon"}. Whatever the answer, you&apos;ll hear from us, and if it isn&apos;t a fit
            we&apos;ll tell you why.
          </p>
        </div>
      ) : null}
    </div>
  );
}

const invalid = (key: string, errors: Record<string, string>) => ({
  "aria-invalid": errors[key] ? true : undefined,
  "aria-describedby": errors[key] ? `gi-${key}-err` : undefined,
});

function Question({
  index,
  value,
  error,
  onChange,
  headingRef,
}: {
  index: number;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const q = giQuestions[index];
  const options = giForm[q.key];
  const hintId = `gi-q${index}-hint`;
  return (
    <fieldset className="mt-5" aria-describedby={[("hint" in q ? hintId : ""), error ? `gi-${q.key}-err` : ""].filter(Boolean).join(" ") || undefined}>
      <legend className="contents">
        <h3 ref={headingRef} tabIndex={-1} className="text-[20px] outline-none">
          {q.title}
        </h3>
      </legend>
      {"hint" in q ? (
        <p id={hintId} className="mt-1.5 text-[14px] text-[#5b6270]">
          {q.hint}
        </p>
      ) : null}
      <div className="mt-5 grid gap-2">
        {options.map((o) => (
          <label key={o.value} className="gi-option">
            <input type="radio" name={`gi-${q.key}`} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="gi-radio" />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      {error ? <ErrorText id={`gi-${q.key}-err`}>{error}</ErrorText> : null}
    </fieldset>
  );
}

function Progress({ current }: { current: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.14em]">
        <span>
          Step {current} of {TOTAL}
        </span>
        <span className="text-[#5b6270] normal-case tracking-normal">About 2 minutes</span>
      </div>
      <div className="mt-2.5 grid grid-cols-5 gap-1.5" aria-hidden="true">
        {Array.from({ length: TOTAL }, (_, i) => (
          <span key={i} className={`h-1.5 rounded-full ${i < current ? "bg-[#111827]" : "bg-[#e5e9e1]"}`} />
        ))}
      </div>
    </div>
  );
}

function BackButton({ onClick, label = "Back", disabled }: { onClick: () => void; label?: string; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="gi-btn gap-2 px-2 text-[#111827] underline-offset-4 hover:underline">
      <ArrowLeft size={18} variant="Linear" color="#111827" />
      {label}
    </button>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`gi-${id}`} className="gi-label">
        {label}
      </label>
      {children}
      {error ? <ErrorText id={`gi-${id}-err`}>{error}</ErrorText> : null}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[#8a1c1c]">
      <Warning2 size={14} variant="Linear" color="#8a1c1c" />
      {children}
    </p>
  );
}
