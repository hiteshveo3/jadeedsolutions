"use client";
/* Homepage hero, "one job, start to finish" (20 Dec 2026, proposal for owner review).
   The visual is the business model itself: one example job travels from a search to a paid invoice,
   each step tagged with the part of the system that did it, and ends on the split (what the owner
   keeps, what Jadeed is paid). No photos (homepage rule), no loop: it plays once when seen, rests
   on the finished ledger, and can be replayed. Reduced motion shows the finished ledger at once.
   Every figure in the card is an example and is tagged as one. Terms: lib/partnership.ts. */
import { Calendar1, MagicStar, Monitor, Receipt21, Refresh2, SearchNormal1, type Icon } from "@/components/glyphs";
import { useCallback, useEffect, useRef, useState } from "react";
import { trustpilotAggregate } from "@/lib/reviews";
import s from "./ledger.module.css";

const ic = { variant: "Linear" as const, color: "currentColor", "aria-hidden": true };

const steps: { by: string; Icon: Icon; title: string; detail: string }[] = [
  { by: "SEO", Icon: SearchNormal1, title: "Found you on Google", detail: "Searched for a specialist nearby" },
  { by: "Website", Icon: Monitor, title: "Asked for a quote", detail: "“Could you come this week?”" },
  { by: "AI reply", Icon: MagicStar, title: "Reply drafted, you approved it", detail: "Answered the same morning" },
  { by: "Booking", Icon: Calendar1, title: "Visit booked", detail: "Thursday, 9:00" },
  { by: "Dashboard", Icon: Receipt21, title: "Job done and paid", detail: "Invoice settled" },
];
const PAID = 2400;
const RATE = 10;
const share = (PAID * RATE) / 100;
const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
/* ms before each next step; the last step reveals the split */
const T = [500, 650, 650, 650, 650, 750];

function Ledger() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const done = step > steps.length;

  /* start once the card is on screen; show the end state at once for reduced motion */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(steps.length + 1); return; }
    /* already on the first screen (desktop): start without waiting for an observer callback */
    if (el.getBoundingClientRect().top < window.innerHeight * 0.7) { setRun(1); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(1); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run || done) return;
    const t = window.setTimeout(() => setStep((v) => v + 1), T[step]);
    return () => window.clearTimeout(t);
  }, [run, step, done]);

  const replay = useCallback(() => { setStep(0); setRun((r) => r + 1); }, []);

  return (
    <div ref={ref} className={s.card} data-done={done || undefined}>
      <div className={s.cardHead}>
        <p><b>One job</b>, from first search to paid</p>
        <span className={s.example}>Example</span>
      </div>
      <ol className={s.steps} aria-label="Example: a customer finds the business on Google, asks for a quote on the website, gets a reply drafted by AI and approved by the owner, books a visit, and pays the invoice.">
        {steps.map(({ by, Icon: Ico, title, detail }, i) => (
          <li key={title} data-on={i < step || undefined} data-now={(!done && i === step - 1) || undefined}>
            <i><Ico size={20} {...ic} /></i>
            <span className={s.txt}><b>{title}</b><small>{detail}</small></span>
            <em>{by}</em>
          </li>
        ))}
      </ol>
      <div className={s.split} data-on={done || undefined} aria-label={`Example: a ${gbp(PAID)} job. The business keeps ${gbp(PAID - share)}; Jadeed's share is ${gbp(share)}, ${RATE}%.`} role="group">
        <div className={s.splitRow}>
          <span>Paid by the customer</span>
          <b>{gbp(PAID)}</b>
        </div>
        <div className={s.bar} aria-hidden="true"><i style={{ width: `${100 - RATE}%` }} /><i style={{ width: `${RATE}%` }} /></div>
        <div className={s.splitKeys}>
          <span><i aria-hidden="true" />You keep <b>{gbp(PAID - share)}</b></span>
          <span><i aria-hidden="true" />Our share <b>{gbp(share)}</b> · {RATE}%</span>
        </div>
        <p className={s.zero}>Setup fee <b>£0</b><span aria-hidden="true">·</span>Monthly fee <b>£0</b></p>
      </div>
      <button type="button" className={s.replay} onClick={replay} data-shown={done || undefined} tabIndex={done ? 0 : -1} aria-hidden={done ? undefined : true}>
        <Refresh2 size={16} {...ic} />Replay
      </button>
    </div>
  );
}

export function HeroLedger() {
  return (
    <section className={s.hero} aria-labelledby="h-hero">
      <div className={s.in}>
        <div className={s.copy}>
          <h1 id="h-hero" className={s.h1}>We grow service businesses. <span>We earn when they do.</span></h1>
          <p className={s.sub}>Website, SEO, social media, software and AI, built and run for you as one system. On a Growth Partnership there is no setup fee and no monthly fee: we take an agreed share, up to 10%, of the revenue we help bring in.</p>
          <div className={s.ctas}>
            <a href="#apply" className={s.primary}>Apply for a Growth Partnership</a>
            <a href="#estimator" className={s.ghost}>See how the share works</a>
          </div>
          <p className={s.fine}>
            Starting out or already established, both can apply. Terms agreed in writing before any work.{" "}
            <a href={trustpilotAggregate.url} target="_blank" rel="noopener">{trustpilotAggregate.score} from {trustpilotAggregate.count} Trustpilot reviews</a>
          </p>
        </div>
        <Ledger />
      </div>
    </section>
  );
}
