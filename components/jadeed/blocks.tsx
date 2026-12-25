import type { ReactNode } from "react";
import { HugeiconsIcon, CheckIcon, CloseIcon, QuoteIcon } from "@/components/icons";
import { Spark } from "@/components/site/ui";

/* Static pieces from the design lab, rebuilt for the live site (all dark). */

/* ── Trades we work with: a quiet static row (the editorial system has no looping motion). ── */
export function TradesMarquee({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 py-1" aria-label="Trades we work with">
      {items.map((t) => (
        <li key={t} className="font-display text-[20px] text-[#2f3a2f] sm:text-[22px]">{t}</li>
      ))}
    </ul>
  );
}

/* ── 2×2 lime ticks under a headline (idea 002 A) ──────────────────── */
export function TickGrid({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 text-[15px] text-white/90">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e6ecdc] text-[#0b1f10]">
            <HugeiconsIcon icon={CheckIcon} size={12} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ── An example statement card: plain, no stamp or torn edge (editorial system) ── */
export function Receipt({ title, rows, totalLabel, total, note, stamp = "Paid" }: { title: string; rows: readonly [string, string][]; totalLabel: string; total: string; note?: string; stamp?: string }) {
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[14px] border border-[#e3e7dc] bg-[#ffffff] px-5 pb-5 pt-4 text-[#0b1f10] tabular-nums">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] text-[#5a6156]">{title}</p>
        <span className="inline-flex h-6 shrink-0 items-center rounded-[6px] tint-tag px-2 text-[12px] font-medium">{stamp.replace(/\s*✓$/, "")}</span>
      </div>
      {rows.map(([k, v]) => (
        <div key={k} className="mt-3 flex justify-between text-sm">
          <span className="text-[#4a544a]">{k}</span>
          <span className="font-medium">{v}</span>
        </div>
      ))}
      <div className="my-4 border-t border-[#e3e7dc]" />
      <div className="flex items-end justify-between">
        <span className="text-sm font-medium">{totalLabel}</span>
        <span className="font-display text-[28px] leading-none">{total}</span>
      </div>
      {note && <p className="mt-3 text-xs leading-5 text-[#5a6156]">{note}</p>}
    </div>
  );
}

/* ── Comparison table, Jadeed column in lime (idea 014 B) ──────────── */
export function CompareTable({ head, rows }: { head: readonly [string, string, string]; rows: readonly (readonly [string, string, string, string])[] }) {
  return (
    <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[620px] border-collapse text-left text-[15px]">
        <thead>
          <tr>
            <th className="w-[24%] p-4" />
            <th className="rounded-t-[16px] bg-[#f4f6ef] p-4 text-sm font-semibold text-[#0b1f10]">
              <span className="inline-flex items-center gap-1.5"><Spark />{head[0]}</span>
            </th>
            <th className="p-4 text-xs font-medium text-[#5a6156]">{head[1]}</th>
            <th className="p-4 text-xs font-medium text-[#5a6156]">{head[2]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, us, a, b], i) => (
            <tr key={label} className="border-t border-white/[0.08]">
              <td className="p-4 text-sm text-white/60">{label}</td>
              <td className={`bg-[#f4f6ef] p-4 font-semibold ${i === rows.length - 1 ? "rounded-b-[16px]" : ""}`}>
                <span className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e6ecdc] text-[#0b1f10]"><HugeiconsIcon icon={CheckIcon} size={12} /></span>
                  {us}
                </span>
              </td>
              <td className="p-4 text-white/65">{a}</td>
              <td className="p-4 text-white/65">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── “Not a result on its own” — crossed chips, then lime (idea 015 B) ── */
export function CrossedChips({ crossed, result, label = "Doesn't count on its own", arrow = "only this counts" }: { crossed: readonly string[]; result: string; label?: string; arrow?: string }) {
  return (
    <div>
      <p className="text-[13px] font-medium text-[#5a6156]">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {crossed.map((t) => (
          <span key={t} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#e3e7dc] bg-[#f4f6ef] px-3.5 text-sm text-[#5a6156] line-through">
            <HugeiconsIcon icon={CloseIcon} size={14} />
            {t}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm text-[#5a6156]">↓ {arrow}</p>
      <p className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-[#e6ecdc] px-5 font-medium text-[#0b1f10]">
        <HugeiconsIcon icon={CheckIcon} size={16} className="text-[#2e7d3c]" />
        {result}
      </p>
    </div>
  );
}

/* ── Clicks rising: a plain line chart, deep green, no fill ─────────────────── */
export function ClicksChart({ badge, from = "First 28 days", to = "Final 28 days", source }: { badge: string; from?: string; to?: string; source: string }) {
  return (
    <figure>
      <div className="flex justify-end">
        <span className="inline-flex items-center gap-1.5 rounded-full tint-tag px-3 py-1 text-xs font-semibold">{badge}</span>
      </div>
      <svg viewBox="0 0 300 140" className="mt-2 block h-auto w-full" aria-hidden="true">
        <g stroke="rgba(11, 31, 16, 0.08)">
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1={10} x2={290} y1={20 + k * 36} y2={20 + k * 36} />
          ))}
        </g>
        <path d="M10 122C50 120 70 114 100 106S160 92 190 72 250 36 290 18" fill="none" stroke="#2e7d3c" strokeWidth={2.6} strokeLinecap="round" />
        <circle cx={290} cy={18} r={5} fill="#2e7d3c" />
        <g fontFamily="var(--font-sans)" fontSize={8} fill="#5a6156">
          <text x={10} y={139}>{from}</text>
          <text x={290} y={139} textAnchor="end">{to}</text>
        </g>
      </svg>
      <figcaption className="mt-2 text-xs text-[#5a6156]">{source}</figcaption>
    </figure>
  );
}

/* ── Browser frame for a screenshot (ideas 042/069) ────────────────── */
export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-white/[0.08] bg-white/[0.06]">
      <div className="flex items-center gap-1.5 border-b border-white/[0.08] bg-white/[0.05] px-3 py-2.5">
        <i className="h-2 w-2 rounded-full bg-white/20" />
        <i className="h-2 w-2 rounded-full bg-white/20" />
        <i className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-2 truncate rounded-full bg-white/[0.06] px-3 py-1 text-[11px] text-white/60">{url}</span>
      </div>
      {children}
    </div>
  );
}

/* ── Big quote with a lime mark and a pill (idea 045 A + owner note) ── */
export function BigQuote({ quote, name, role, logo, pill }: { quote: string; name: string; role: string; logo?: string; pill?: string }) {
  return (
    <figure className="max-w-3xl">
      <div className="flex flex-wrap items-center gap-3">
        <HugeiconsIcon icon={QuoteIcon} size={44} className="text-[#0b1f10]" />
        {pill && <span className="rounded-full tint-tag px-3.5 py-1.5 text-xs font-semibold">{pill}</span>}
      </div>
      <blockquote className="mt-5 text-[22px] font-medium leading-[1.4] tracking-[-.02em] sm:text-[28px]">“{quote}”</blockquote>
      <figcaption className="mt-7 flex items-center gap-3">
        {logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
        )}
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-white/60">{role}</p>
        </div>
      </figcaption>
    </figure>
  );
}
