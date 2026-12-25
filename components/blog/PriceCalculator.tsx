"use client";

/** Price per sold hour, from the reader's own figures. Formula and example inputs: lib/service-pricing.ts. */
import { useEffect, useId, useMemo, useState } from "react";
import { parseNumber } from "@/lib/parse-number";
import { PRESETS, UK, priceService, type Country, type PricingInput, type Trade } from "@/lib/service-pricing";
import s from "@/components/article/article.module.css";

type Key = keyof PricingInput;
type Field = { key: Key; label: string; hint: string; unit: "%" | "money" | "count"; max: number; only?: Country };

const FIELDS: Field[] = [
  { key: "wage", label: "Pay an hour", hint: "Before tax", unit: "money", max: 1000 },
  { key: "hoursPerWeek", label: "Paid hours a week", hint: "For one worker", unit: "count", max: 100 },
  { key: "daysOff", label: "Paid days off a year", hint: "Holiday and sickness", unit: "count", max: 200 },
  { key: "soldShare", label: "Hours customers pay for", hint: "Share of hours at work", unit: "%", max: 100 },
  { key: "miles", label: "Miles a year", hint: "For one worker", unit: "count", max: 200000 },
  { key: "mileRate", label: "Cost a mile", hint: "Fuel, wear and insurance", unit: "money", max: 20 },
  { key: "overhead", label: "Overheads a year", hint: "This worker's share", unit: "money", max: 10000000 },
  { key: "employerRate", label: "Employer taxes", hint: "Share of wages", unit: "%", max: 100, only: "US" },
  { key: "margin", label: "Profit margin", hint: "Share of the price", unit: "%", max: 95 },
  { key: "leadFee", label: "Lead fee or commission", hint: "Share of the price", unit: "%", max: 95 },
];

const TRADES: { value: Trade; label: string }[] = [
  { value: "cleaning", label: "Cleaning" },
  { value: "joinery", label: "Joinery" },
  { value: "moving", label: "Moving" },
];
const COUNTRIES: { value: Country; label: string }[] = [{ value: "UK", label: "UK" }, { value: "US", label: "US" }];
const YES_NO = [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }];

const toText = (i: PricingInput) => Object.fromEntries(Object.entries(i).map(([k, v]) => [k, String(v)])) as Record<Key, string>;

function Segments<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className={s.fieldLabel}>{label}</legend>
      <div className="mt-1.5 inline-flex max-w-full rounded-[10px] bg-[#e6ecdc] p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`min-h-11 rounded-[7px] px-4 text-[15px] transition-colors duration-200 ${value === o.value ? "bg-[#ffffff] text-[#0b1f10]" : "text-[#5a6156] hover:text-[#0b1f10]"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function PriceCalculator() {
  const id = useId();
  const [country, setCountry] = useState<Country>("UK");
  const [trade, setTrade] = useState<Trade>("cleaning");
  const [niCovered, setNiCovered] = useState(false);
  const [vals, setVals] = useState(() => toText(PRESETS.UK.cleaning));
  const [announce, setAnnounce] = useState("");

  const load = (c: Country, t: Trade) => {
    setCountry(c);
    setTrade(t);
    setNiCovered(false);
    setVals(toText(PRESETS[c][t]));
  };

  const fields = FIELDS.filter((f) => !f.only || f.only === country);
  const { numbers, errors } = useMemo(() => {
    const numbers = {} as PricingInput;
    const errors: Partial<Record<Key, string>> = {};
    for (const f of FIELDS) {
      const n = parseNumber(vals[f.key], f.unit);
      if (n === null) errors[f.key] = "Enter a number";
      else if (n > f.max) errors[f.key] = `Use ${f.max.toLocaleString("en-GB")} or less`;
      numbers[f.key] = n ?? 0;
    }
    return { numbers, errors };
  }, [vals]);

  const valid = fields.every((f) => !errors[f.key]);
  const r = valid ? priceService(numbers, country, niCovered) : null;
  const more = r && numbers.soldShare <= 95 ? priceService({ ...numbers, soldShare: numbers.soldShare + 5 }, country, niCovered) : null;

  const money = useMemo(() => {
    const f = new Intl.NumberFormat(country === "UK" ? "en-GB" : "en-US", { style: "currency", currency: country === "UK" ? "GBP" : "USD" });
    return (n: number) => f.format(n);
  }, [country]);
  const symbol = country === "UK" ? "£" : "$";
  const hours = (n: number) => Math.round(n).toLocaleString("en-GB");

  // One calm, debounced sentence for screen readers instead of announcing every number on each key press.
  const spoken = r ? `Price ${money(r.price)} an hour. Break-even ${money(r.breakEven)}.` : "Some numbers need fixing.";
  useEffect(() => {
    const t = setTimeout(() => setAnnounce(spoken), 700);
    return () => clearTimeout(t);
  }, [spoken]);

  return (
    <section className={`${s.calc} ${s.calcVars}`} aria-labelledby={`${id}-title`}>
      <div className={s.calcHead}>
        <h3 id={`${id}-title`} className={s.calcTitle}>Price per hour calculator</h3>
        <p className={s.calcIntro}>Pick the nearest example, then replace every figure with your own. Nothing you type leaves this page.</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-4">
        <Segments label="Country" options={COUNTRIES} value={country} onChange={(c) => load(c, trade)} />
        <Segments label="Example" options={TRADES} value={trade} onChange={(t) => load(country, t)} />
        {country === "UK" && (
          <Segments label="Employment Allowance covers your NI?" options={YES_NO} value={niCovered ? "yes" : "no"} onChange={(v) => setNiCovered(v === "yes")} />
        )}
      </div>

      <div className={s.calcGrid}>
        <fieldset className={s.calcInputs}>
          <legend className={s.srOnly}>Your figures</legend>
          {fields.map((f) => {
            const err = errors[f.key];
            const inputId = `${id}-${f.key}`;
            return (
              <div key={f.key} className={s.field}>
                <label htmlFor={inputId} className={s.fieldLabel}>{f.label}</label>
                <span className={s.fieldHint} id={`${inputId}-hint`}>{f.hint}</span>
                <span className={s.inputWrap} data-unit={f.unit}>
                  {f.unit === "money" && <span className={s.affix} aria-hidden="true">{symbol}</span>}
                  <input
                    id={inputId}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={vals[f.key]}
                    onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))}
                    aria-invalid={err ? true : undefined}
                    aria-describedby={`${inputId}-hint${err ? ` ${inputId}-err` : ""}`}
                    className={s.input}
                  />
                  {f.unit === "%" && <span className={s.affix} aria-hidden="true">%</span>}
                </span>
                {err && <span id={`${inputId}-err`} className={s.fieldError}>{err}</span>}
              </div>
            );
          })}
        </fieldset>

        <div className={s.calcOut}>
          <ol className={s.funnelRow} aria-label="Hours in a year for one worker">
            <li><b>{r ? hours(r.paid) : "–"}</b> paid</li>
            <li><b>{r ? hours(r.attended) : "–"}</b> at work</li>
            <li><b>{r ? hours(r.sold) : "–"}</b> sold</li>
          </ol>
          <div className={s.bigStat}>
            <span className={s.bigLabel}>Price for one worker, one hour</span>
            <span className={s.bigValue}>{r ? money(r.price) : "–"}</span>
          </div>
          <dl className={s.outList}>
            {country === "UK" && (
              <div><dt>With 20% VAT<span>If you are registered</span></dt><dd>{r ? money(r.price * (1 + UK.vat)) : "–"}</dd></div>
            )}
            <div><dt>Break-even<span>Below this, the hour loses money</span></dt><dd>{r ? money(r.breakEven) : "–"}</dd></div>
            <div><dt>Two-hour minimum charge</dt><dd>{r ? money((Math.round(r.price * 100) / 100) * 2) : "–"}</dd></div>
            <div><dt>One worker&rsquo;s full cost a year</dt><dd>{r ? money(r.yearCost) : "–"}</dd></div>
          </dl>
          {r && more && (
            <p className={s.insight}>
              Sell {numbers.soldShare + 5}% of the hours instead of {numbers.soldShare}% and the price you need falls by <b>{money(r.price - more.price)}</b> an hour.
            </p>
          )}
          {!r && <p className={s.insight}>{valid ? "Margin and lead fee must add up to less than 100%, and some hours must be sold." : "Fix the highlighted figures to see the results."}</p>}
        </div>
      </div>
      <p className={s.calcNote}>
        {country === "UK"
          ? "Adds employer National Insurance and the minimum pension at 2026-27 rates. Above 10,000 miles, HMRC's flat rate drops to 25p, so lower the cost a mile."
          : "Health insurance and retirement plans are not included. Raise the employer percentage if you offer them."}{" "}
        Materials are extra. This is arithmetic, not a market rate.
      </p>
      <p className={s.srOnly} aria-live="polite">{announce}</p>
    </section>
  );
}
