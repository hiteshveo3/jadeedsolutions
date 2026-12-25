"use client";
/* Earnings calculator, built exactly like the AFS Removals price calculator (owner, 19 Dec 2026:
   "AFS jaisa exact, colours ke ilawa sab"). Same parts in the same places: picture tiles, a ruler
   with two inputs that work the number out, two sliding-pill controls with a switch, a sticky
   receipt whose figure counts to the new total with a three-part ring, and on phones a running
   total riding along the bottom. The pictures show booking duration, then project scope.
   Arithmetic on the owner's own numbers, never a forecast. Rates: up to 10% (small or new),
   5% (larger, established), as on the decision register. Wording is a proposal awaiting approval. */
import { ArrowRight } from "@/components/glyphs";
import { useEffect, useId, useRef, useState } from "react";
import { SectionHead, ic, section, wrap } from "./ui";

const gbp = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;
/* Pounds and pence when any line has pence, so the receipt always adds up (brief F10: £52.50 + £15 + £82.50
   = £150, never £53 + £15 + £83). Whole pounds otherwise. */
const money = (pence: boolean) => (n: number) =>
  pence ? `£${(Math.round(n * 100) / 100).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : gbp(n);
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

const SIZES = [
  { key: "fix", label: "Quick fix", value: 150, image: "quick-fix" },
  { key: "half", label: "Half-day job", value: 400, image: "half-day" },
  { key: "day", label: "Full-day job", value: 900, image: "full-day" },
  { key: "small", label: "Small project", value: 2500, image: "counter" },
  { key: "big", label: "Big project", value: 6000, image: "reception" },
  { key: "fit", label: "Full fit-out", value: 15000, image: "shop" },
];

/* Counts from the figure on screen to the new one; jumps for reduced motion. */
function useCount(to: number) {
  const [n, setN] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    const start = from.current;
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 160; // M08: keeps pace with the slider
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = ms ? Math.min(1, (t - t0) / ms) : 1;
      from.current = start + (to - start) * (1 - (1 - k) ** 3);
      setN(from.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return n;
}

/* A segmented switch: one pill slides to the chosen option. */
function Pills({ label, options, value, onChange, toggle }: { label: string; options: string[]; value: number; onChange: (i: number) => void; toggle?: { label: string; on: boolean; set: (v: boolean) => void } }) {
  return (
    <fieldset className="m-0 min-w-0 rounded-[16px] border-0 bg-[#f4f6ef] p-4">
      <legend className="sr-only">{label}</legend>
      <p aria-hidden="true" className="text-[15px] font-medium text-[#0b1f10]">{label}</p>
      <div className="relative mt-2 grid rounded-full bg-[#e3e9d8] p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 rounded-full bg-[#143c1f] transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{ width: `calc((100% - 0.5rem) / ${options.length})`, transform: `translateX(${value * 100}%)` }}
        />
        {options.map((o, i) => (
          <button key={o} type="button" aria-pressed={value === i} onClick={() => onChange(i)} className={cx("relative min-h-11 rounded-full px-1 text-[13px] transition-colors duration-300 sm:text-[14px]", value === i ? "text-[#f4f7ee]" : "text-[#0b1f10] hover:text-[#2e7d3c]")}>
            {o}
          </button>
        ))}
      </div>
      {toggle && (
        <label className="mt-2 flex min-h-11 cursor-pointer items-center justify-between gap-3 text-[14px] text-[#4a544a]">
          {toggle.label}
          <input type="checkbox" role="switch" checked={toggle.on} onChange={(e) => toggle.set(e.target.checked)} className="peer sr-only" />
          <span aria-hidden="true" className="relative h-7 w-12 shrink-0 rounded-full bg-[#0b1f10]/15 transition-colors duration-300 after:absolute after:left-1 after:top-1 after:size-5 after:rounded-full after:bg-[#fff] after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.34,1.4,0.64,1)] peer-checked:bg-[#2e7d3c] peer-checked:after:translate-x-5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2e7d3c]" />
        </label>
      )}
    </fieldset>
  );
}

/* Extra jobs a month: two inputs work it out; the ruler below shows it and can be dragged. */
const MAX = 40;
function Jobs({ jobs, onJobs }: { jobs: number; onJobs: (n: number) => void }) {
  const eId = useId();
  const wId = useId();
  const [enq, setEnq] = useState("");
  const [win, setWin] = useState("");
  useEffect(() => {
    const e = Number(enq), w = Number(win);
    if (enq && win && w <= 100) onJobs(Math.min(MAX, Math.round((e * w) / 100)));
  }, [enq, win, onJobs]);
  const field = "mt-1 h-12 w-full rounded-[12px] border border-[#d6dccd] bg-[#fff] px-3 text-[16px] text-[#0b1f10] placeholder:text-[#8a9384] focus:border-[#2e7d3c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7d3c]/30";
  return (
    <div className="mt-6 rounded-[16px] bg-[#f4f6ef] p-4">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[15px] font-medium">Extra jobs a month</span>
        <span className="text-[22px] font-medium tabular-nums text-[#2e7d3c]">{jobs} {jobs === 1 ? "job" : "jobs"}</span>
      </div>
      <div className="relative mt-3 h-12 rounded-[10px] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#2e7d3c]">
        <div aria-hidden="true" className="flex h-full items-center justify-between">
          {Array.from({ length: MAX + 1 }, (_, i) => (
            <span key={i} className={cx("w-0.5 rounded-full transition-[height,background-color] duration-150 motion-reduce:transition-none", i <= jobs ? "bg-[#2e7d3c]" : "bg-[#0b1f10]/15", i === jobs ? "h-10 w-1" : i % 10 === 0 ? "h-7" : "h-4")} />
          ))}
        </div>
        <input type="range" aria-label="Extra jobs a month" min={0} max={MAX} value={jobs} onChange={(e) => onJobs(Number(e.target.value))} className="absolute inset-0 size-full cursor-pointer opacity-0" />
      </div>
      <div aria-hidden="true" className="flex justify-between text-[13px] text-[#5a6156]"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span></div>
      <details className="mt-2">
        <summary className="flex min-h-11 cursor-pointer items-center text-[14px] text-[#2e7d3c] underline underline-offset-4">Work it out from your enquiries</summary>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label htmlFor={eId} className="text-[14px] text-[#4a544a]">New enquiries a month<input id={eId} inputMode="numeric" placeholder="For example 20" value={enq} onChange={(e) => setEnq(e.target.value.replace(/\D/g, "").slice(0, 4))} className={field} /></label>
        <label htmlFor={wId} className="text-[14px] text-[#4a544a]">How many you win, in %<input id={wId} inputMode="numeric" placeholder="For example 30" value={win} onChange={(e) => setWin(e.target.value.replace(/\D/g, "").slice(0, 3))} className={field} /></label>
      </div>
      {enq && win && Number(win) > 100 ? <p role="status" className="mt-2 text-[13px] text-[#5a6156]">The share you win cannot be more than 100%. The number of jobs above has not changed.</p>
        : Math.round((Number(enq) * Number(win)) / 100) > MAX ? <p role="status" className="mt-2 text-[13px] text-[#5a6156]">This shows up to {MAX} jobs a month. For more, ask us for a written plan.</p> : null}
      </details>
    </div>
  );
}

/* Three-part ring: what stays with you, your costs, our share. */
function Ring({ parts, label }: { parts: number[]; label: string }) {
  const r = 34, c = 2 * Math.PI * r;
  const tones = ["#2e7d3c", "#c9d4c5", "#a6e22e"];
  let at = 0;
  return (
    <svg width="84" height="84" viewBox="0 0 84 84" role="img" aria-label={label}>
      <circle cx="42" cy="42" r={r} fill="none" stroke="#eef1e8" strokeWidth="12" />
      {parts.map((p, i) => {
        const len = Math.max(0, p) * c;
        const el = <circle key={i} cx="42" cy="42" r={r} fill="none" stroke={tones[i]} strokeWidth="12" strokeDasharray={`${len} ${c}`} strokeDashoffset={-at} transform="rotate(-90 42 42)" className="transition-[stroke-dasharray,stroke-dashoffset] duration-200 motion-reduce:transition-none" />;
        at += len;
        return el;
      })}
    </svg>
  );
}

const COSTS = [0, 20, 35, 50, 65];
const STAGES = ["New", "Small", "Larger", "Established"];
const rateFor = (stage: number) => (stage <= 1 ? 10 : 5);

export function AfsEstimator() {
  const [size, setSize] = useState("big");
  const [jobs, setJobs] = useState(2);
  const [cost, setCost] = useState(2);
  const [stage, setStage] = useState(1);
  const [year, setYear] = useState(false);
  const job = SIZES.find((x) => x.key === size) ?? SIZES[4];
  const k = year ? 12 : 1;
  const rate = rateFor(stage);
  const revenue = job.value * jobs * k;
  const costs = (revenue * COSTS[cost]) / 100;
  const share = (revenue * rate) / 100;
  const keep = revenue - costs - share;
  const total = useCount(keep);
  /* the figures go to the form as an editable note the visitor can change or delete (brief F14) */
  const applyHref = `/apply?from=home&service=partnership${jobs ? `&est=${jobs}x${job.value}` : ""}`;
  const fmt = money([revenue, costs, share, keep].some((v) => Math.round(v * 100) % 100 !== 0));
  const per = year ? "year" : "month";
  const part = (v: number) => (revenue ? v / revenue : 0);

  /* Phones: while the choices are on screen, the running total rides along the bottom with the
     apply button, and the Jadeed AI button steps aside (body.est-live, chat.css). */
  const choices = useRef<HTMLDivElement>(null);
  /* the small running total steps aside once the full receipt is on screen: one Apply at a time */
  const receipt = useRef<HTMLDivElement>(null);
  const [seenFull, setSeenFull] = useState(false);
  useEffect(() => {
    const el = receipt.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setSeenFull(e.isIntersecting), { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const el = choices.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle("est-live", e.isIntersecting), { rootMargin: "-25% 0px -15% 0px" });
    io.observe(el);
    return () => {
      io.disconnect();
      document.body.classList.remove("est-live");
    };
  }, []);

  return (
    <section id="estimator" className={section} aria-labelledby="h-est">
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-12">
          <div ref={choices} className="min-w-0">
            <div className="[&>div]:mb-0">
              <SectionHead id="h-est" eyebrow="Try the model" title="Work out your numbers" accent="in a minute." intro="Choose your usual job, how many extra jobs a month, and your costs. This is arithmetic on your numbers, not a promise of results." />
            </div>

            <p className="mb-3 mt-6 text-[15px] font-medium text-[#4a544a]">Choose your usual job</p>
            <div className="grid grid-cols-2 gap-2 min-[360px]:grid-cols-3">
              {SIZES.map((x) => {
                const on = x.key === size;
                return (
                  <button key={x.key} type="button" aria-pressed={on} onClick={() => setSize(x.key)} className={cx("relative flex flex-col rounded-[16px] p-2 text-start transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d3c]", on ? "bg-[#143c1f] text-[#f4f7ee]" : "bg-[#f5f5f4] hover:bg-[#ebebea]")}>
                    <img src={`/illustrations/job-scope/${x.image}.webp`} alt="" width="640" height="640" loading="lazy" decoding="async" className="aspect-square w-full rounded-[10px] object-cover" />
                    <span className={cx("mt-2 text-[14px] font-medium leading-snug sm:px-1 sm:text-[15px]", on ? "text-[#f4f7ee]" : "text-[#0b1f10]")}>{x.label}</span>
                    <span className={cx("pb-1 text-[13px] tabular-nums sm:px-1", on ? "text-[#c9d8c2]" : "text-[#5a6156]")}>{gbp(x.value)} a job</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[14px] text-[#5a6156]">Pick the size closest to your average job. You can change it any time.</p>

            <Jobs jobs={jobs} onJobs={setJobs} />
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <Pills label="Your costs on each job" options={COSTS.map((c) => `${c}%`)} value={cost} onChange={setCost} />
              <Pills label="Your business" options={STAGES} value={stage} onChange={setStage} toggle={{ label: "Show a year, not a month", on: year, set: setYear }} />
            </div>

            <div className={cx(seenFull && "invisible", "rides-dock sticky bottom-[calc(68px+0.75rem+env(safe-area-inset-bottom))] z-20 mt-4 flex items-center gap-3 rounded-[16px] border border-[#e3e7dc] bg-[#fff] p-2.5 ps-4 lg:hidden")}>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] text-[#5a6156]">Stays with you each {per}</span>
                <span aria-hidden="true" className="block text-[1.5rem] font-medium leading-tight tabular-nums text-[#2e7d3c]">{fmt(total)}</span>
              </span>
              <a href={applyHref} rel="noreferrer" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#143c1f] px-5 text-[16px] text-[#f4f7ee] no-underline hover:bg-[#24592f]">
                Apply <ArrowRight size={18} {...ic} />
              </a>
            </div>
          </div>

          {/* short on purpose (owner, 22 Dec 2026): the total and Apply fit one laptop screen, above the AI button.
              It rides just under the header, and higher while the header is hidden (useQuietBars). */}
          <div ref={receipt} className="rounded-[16px] bg-[#f4f6ef] p-5 transition-[top] duration-300 motion-reduce:transition-none sm:p-6 lg:sticky lg:top-20 lg:self-start lg:[[data-bars=away]_&]:top-6">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[14px] leading-[1.45] text-[#4a544a]">Stays with you each {per}, after costs and our share</p>
                <p aria-hidden="true" className="mt-1 text-[2.75rem] font-medium leading-tight tabular-nums text-[#2e7d3c]">{fmt(total)}</p>
                <p aria-live="polite" className="sr-only">Stays with you {fmt(keep)} a {per}</p>
              </div>
              <span className="shrink-0"><Ring parts={[part(keep), part(costs), part(share)]} label={`Stays with you ${Math.round(part(keep) * 100)}%, your costs ${Math.round(part(costs) * 100)}%, our share ${Math.round(part(share) * 100)}%`} /></span>
            </div>
            <dl className="m-0 mt-3 space-y-2 border-t-[1.5px] border-dashed border-[#c9d0c2] pt-3 text-[14px]">
              {([
                [`${jobs * k} extra ${jobs * k === 1 ? "job" : "jobs"} at ${gbp(job.value)}`, fmt(revenue), ""],
                [`Your costs (${COSTS[cost]}%)`, costs ? `−${fmt(costs)}` : revenue ? "None" : "£0", "bg-[#c9d4c5]"],
                [`Our share (${rate === 10 ? "up to 10%" : "5%"})`, share ? `−${fmt(share)}` : "£0", "bg-[#a6e22e]"],
                ["Setup fee and monthly fee", "£0", ""],
              ] as const).map(([name, v, tone]) => (
                <div key={name} className="flex justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#4a544a]">{name}{tone && <span aria-hidden="true" className={cx("size-2.5 rounded-full", tone)} />}</dt>
                  <dd className="m-0 text-end font-medium tabular-nums text-[#0b1f10]">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[13px] text-[#5a6156]">Only jobs from customers we bring count. VAT, refunds and cancelled jobs are left out.</p>
            <a href={applyHref} rel="noreferrer" className="mt-4 flex h-12 items-center justify-center rounded-full bg-[#143c1f] text-[16px] text-[#f4f7ee] no-underline transition-colors hover:bg-[#24592f]">Apply for a Growth Partnership</a>
          </div>
        </div>
      </div>
    </section>
  );
}
