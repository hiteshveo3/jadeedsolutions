"use client";

import { useState } from "react";
import { dubaiOffer } from "@/lib/dubai-interior";



/**
 * Shows the fee on a project the visitor chooses. Plain arithmetic on the published rate;
 * it is an illustration, not a quote or a promise of how many projects we will bring.
 */
export function DubaiFeeCalculator({ currency = "AED" }: { currency?: "AED" | "£" }) {
  const gbp = currency === "£";
  const aed = (n: number) => `${currency}${gbp ? "" : " "}${Math.round(n).toLocaleString("en-US")}`;
  const [value, setValue] = useState(gbp ? 100_000 : 400_000);
  const [count, setCount] = useState(1);

  const fee = (value * dubaiOffer.feePercent) / 100;
  const standard = (value * dubaiOffer.standardPercent) / 100;
  const total = fee * count;

  return (
    <div className="rounded-[16px] border border-white/[0.08] bg-white/[0.05] p-6 sm:p-8">
      <p className="text-[13px] font-medium text-[#0b1f10]">Try it with your own numbers</p>
      <h3 className="mt-2 text-2xl tracking-[-.04em] sm:text-3xl">What would we cost on a project?</h3>

      <div className="mt-7">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="dubai-project-value" className="text-sm font-semibold">Average project value you invoice</label>
          <output className="text-lg font-semibold tracking-[-.03em] text-[#0b1f10]">{aed(value)}</output>
        </div>
        <input
          id="dubai-project-value"
          type="range"
          min={gbp ? 10_000 : 50_000}
          max={gbp ? 500_000 : 2_000_000}
          step={gbp ? 5_000 : 25_000}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="mt-3 h-2 w-full cursor-pointer accent-[#2e7d3c]"
        />
        <div className="mt-1 flex justify-between text-xs text-[#5a6156]"><span>{gbp ? "£10k" : "AED 50k"}</span><span>{gbp ? "£500k" : "AED 2M"}</span></div>
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold">Paid projects that came through Jadeed</p>
        <div className="mt-2 flex gap-2" role="radiogroup" aria-label="Paid projects that came through Jadeed">
          {[1, 2, 3, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={count === n}
              onClick={() => setCount(n)}
              className={`h-11 min-w-12 rounded-full px-4 text-sm font-semibold transition-colors ${count === n ? "bg-[#e6ecdc] text-[#0b1f10]" : "bg-white/[0.07] text-white/80 hover:bg-white/[0.12]"}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <dl className="mt-7 grid gap-3 sm:grid-cols-2">
        <div className="surface rounded-[18px] p-5">
          <dt className="text-xs font-medium text-[#0b1f10]">Your fee at {dubaiOffer.feePercent}%</dt>
          <dd className="mt-1 text-3xl font-semibold tracking-[-.04em]">{aed(total)}</dd>
          <p className="mt-1 text-sm text-white/70">{count === 1 ? "On one project" : `On ${count} projects`}, each charged only after that client has paid you.</p>
        </div>
        <div className="rounded-[18px] bg-white/[0.05] p-5">
          <dt className="text-xs font-medium text-white/60">Standard rate at {dubaiOffer.standardPercent}%</dt>
          <dd className="mt-1 text-3xl font-semibold tracking-[-.04em] text-[#5a6156] line-through decoration-white/30">{aed(standard * count)}</dd>
          <p className="mt-1 text-sm text-white/70">You keep {aed((standard - fee) * count)} more with the interior-design rate.</p>
        </div>
      </dl>
      <p className="mt-4 text-xs leading-5 text-[#5a6156]">An illustration of the published rate, not a quote or a promise of how many projects we will bring.</p>
    </div>
  );
}
