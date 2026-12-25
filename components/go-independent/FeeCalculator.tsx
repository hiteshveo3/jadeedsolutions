"use client";

import { useEffect, useId, useState } from "react";
import { gbp, giCalc, giRate } from "@/lib/go-independent";

/* One card: controls on the left, the result on the right as a proportional bar and a short
   receipt. Shows revenue after our fee, never "profit"; job costs are the visitor's own
   figure and no margin is assumed. */
export function FeeCalculator() {
  const id = useId();
  const [invoice, setInvoice] = useState(giCalc.initial);
  const [costsOn, setCostsOn] = useState(false);
  const [costsText, setCostsText] = useState("");
  const [announce, setAnnounce] = useState("");

  const fee = invoice * giRate;
  const revenue = invoice - fee;
  const costs = costsOn ? Math.max(0, Number(costsText.replace(/[^\d.]/g, "")) || 0) : 0;
  const shownCosts = Math.min(costs, revenue);
  const left = revenue - costs;
  const fill = ((invoice - giCalc.min) / (giCalc.max - giCalc.min)) * 100;
  const pct = (n: number) => `${(n / invoice) * 100}%`;

  useEffect(() => {
    const t = setTimeout(
      () => setAnnounce(`Invoice ${gbp(invoice)}. Jadeed fee ${gbp(fee)}. Revenue after our fee ${gbp(revenue)}.${costs > 0 ? ` After your costs, ${left >= 0 ? gbp(left) : "nothing"} is left before overheads and tax.` : ""}`),
      400
    );
    return () => clearTimeout(t);
  }, [invoice, fee, revenue, costs, left]);

  return (
    <div className="gi-card grid overflow-hidden border border-[#e5e9e1] lg:grid-cols-[1fr_1.05fr]">
      {/* Controls */}
      <div className="p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor={`${id}-invoice`} className="text-[15px] font-semibold">
            Eligible invoice
          </label>
          <output htmlFor={`${id}-invoice`} className="gi-num text-[22px] font-bold tracking-[-0.5px]">
            {gbp(invoice)}
          </output>
        </div>
        <input
          id={`${id}-invoice`}
          type="range"
          className="gi-range mt-2"
          min={giCalc.min}
          max={giCalc.max}
          step={giCalc.step}
          value={invoice}
          onChange={(e) => setInvoice(Number(e.target.value))}
          style={{ ["--fill" as string]: `${fill}%` }}
          aria-valuetext={gbp(invoice)}
        />
        <div className="gi-num flex justify-between text-[12px] text-[#5b6270]">
          <span>{gbp(giCalc.min)}</span>
          <span>{gbp(giCalc.max)}</span>
        </div>
        <fieldset className="mt-5">
          <legend className="text-[12px] text-[#5b6270]">Try an example (not a price guide)</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {giCalc.examples.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setInvoice(value)}
                aria-pressed={invoice === value}
                className={`gi-num min-h-[40px] rounded-[8px] border px-3.5 text-[14px] font-semibold transition-colors ${
                  invoice === value ? "border-[#111827] bg-[#f1f8ea]" : "border-[#e5e9e1] bg-[#ffffff] hover:border-[#5b6270]"
                }`}
              >
                {gbp(value)}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 border-t border-[#e5e9e1] pt-5">
          <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] font-semibold">
            <input type="checkbox" checked={costsOn} onChange={(e) => setCostsOn(e.target.checked)} className="h-5 w-5 accent-[#111827]" />
            Include my own job costs
          </label>
          {costsOn ? (
            <div className="mt-2">
              <label htmlFor={`${id}-costs`} className="gi-label">
                Materials, labour and other costs for this job
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[16px] text-[#5b6270]">£</span>
                <input
                  id={`${id}-costs`}
                  inputMode="decimal"
                  className="gi-input gi-num !pl-8"
                  value={costsText}
                  onChange={(e) => setCostsText(e.target.value)}
                  placeholder="Your figure"
                  aria-describedby={`${id}-costs-hint`}
                />
              </div>
              <p id={`${id}-costs-hint`} className="mt-1.5 text-[13px] text-[#5b6270]">
                We don&apos;t assume a margin.
              </p>
            </div>
          ) : null}
        </div>
      </div>

      {/* Result */}
      <div className="border-t border-[#e5e9e1] bg-[#f9fbf7] p-6 sm:p-8 lg:border-l lg:border-t-0">
        <p className="text-[14px] text-[#5b6270]">Revenue after our fee</p>
        <p className="gi-num mt-1 text-[44px] font-bold leading-none tracking-[-1.5px] sm:text-[52px]">{gbp(revenue)}</p>

        <div className="mt-6 flex h-4 overflow-hidden rounded-full bg-[#e5e9e1]" aria-hidden="true">
          {shownCosts > 0 ? <span className="gi-hatch h-full" style={{ width: pct(shownCosts) }} /> : null}
          <span className="h-full bg-[#9fe870]" style={{ width: pct(revenue - shownCosts) }} />
          <span className="h-full bg-[#111827]" style={{ width: pct(fee) }} />
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#5b6270]" aria-hidden="true">
          {shownCosts > 0 ? (
            <li className="flex items-center gap-1.5">
              <span className="gi-hatch h-2.5 w-2.5 rounded-[2px]" /> Your costs
            </li>
          ) : null}
          <li className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#9fe870]" /> {shownCosts > 0 ? "Left" : "Your revenue"}
          </li>
          <li className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#111827]" /> Jadeed fee (5%)
          </li>
        </ul>

        <dl className="mt-6 text-[15px]">
          <Row label="Eligible invoice" value={gbp(invoice)} />
          <Row label="Jadeed fee (5%)" value={`−${gbp(fee)}`} />
          <Row label="Revenue after our fee" value={gbp(revenue)} strong />
          {costs > 0 ? (
            <>
              <Row label="Your job costs" value={`−${gbp(costs)}`} />
              <Row label="Left before overheads and tax" value={left >= 0 ? gbp(left) : "—"} strong />
            </>
          ) : null}
        </dl>
        {costs > 0 && left < 0 ? <p className="mt-2 text-[13px] font-semibold text-[#8a1c1c]">Your costs are higher than the revenue on this job.</p> : null}
        <p className="mt-4 text-[13px] leading-relaxed text-[#5b6270]">Revenue, not profit: materials, labour, running costs and tax still come out of it.</p>
      </div>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 py-2.5 ${strong ? "border-t border-[#111827] font-bold" : "border-t border-dashed border-[#e5e9e1]"}`}>
      <dt className={strong ? "" : "text-[#5b6270]"}>{label}</dt>
      <dd className="gi-num">{value}</dd>
    </div>
  );
}
