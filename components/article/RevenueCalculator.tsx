"use client";

/**
 * Revenue potential calculator for the article's equation:
 *   Traffic × Conversion Rate × Lead Quality × Close Rate × Customer Value = Revenue Potential
 * Defaults are the article's own worked examples: 1,000 visitors at 2% (section 19), and $1,200
 * revenue at a 40% margin with 25% of leads becoming customers (section 34), which gives the
 * $120 gross-profit value per lead the article quotes. The reader replaces them with their numbers.
 */
import { useEffect, useId, useMemo, useState } from "react";
import { parseNumber } from "@/lib/parse-number";
import s from "./article.module.css";

type Key = "visitors" | "conversion" | "quality" | "close" | "value" | "margin";
type Field = { key: Key; label: string; hint: string; unit: "%" | "money" | "count"; max: number };

const FIELDS: Field[] = [
  { key: "visitors", label: "Website visitors a month", hint: "Traffic", unit: "count", max: 10_000_000 },
  { key: "conversion", label: "Visitors who enquire", hint: "Conversion rate", unit: "%", max: 100 },
  { key: "quality", label: "Enquiries that are qualified", hint: "Lead quality", unit: "%", max: 100 },
  { key: "close", label: "Qualified leads that book", hint: "Close rate", unit: "%", max: 100 },
  { key: "value", label: "Average revenue per customer", hint: "Customer value", unit: "money", max: 10_000_000 },
  { key: "margin", label: "Gross margin", hint: "Share of revenue kept after job costs", unit: "%", max: 100 },
];

const DEFAULTS: Record<Key, string> = { visitors: "1000", conversion: "2", quality: "50", close: "50", value: "1200", margin: "40" };

const CURRENCIES = [
  { code: "USD", label: "US dollar ($)" },
  { code: "GBP", label: "Pound sterling (£)" },
  { code: "EUR", label: "Euro (€)" },
  { code: "CAD", label: "Canadian dollar (C$)" },
  { code: "AED", label: "UAE dirham (AED)" },
];

const fmtCount = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: n > 0 && n < 10 && !Number.isInteger(n) ? 1 : 0 });

export function RevenueCalculator() {
  const id = useId();
  const [vals, setVals] = useState<Record<Key, string>>(DEFAULTS);
  const [currency, setCurrency] = useState("USD");
  const [announce, setAnnounce] = useState("");

  const parsed = useMemo(() => {
    const out = {} as Record<Key, number | null>;
    const errors = {} as Record<Key, string | null>;
    for (const f of FIELDS) {
      const n = parseNumber(vals[f.key], f.unit);
      out[f.key] = n;
      errors[f.key] = n === null ? "Enter a number" : n > f.max ? (f.unit === "%" ? "Use 0 to 100" : "That number is too large") : null;
    }
    return { out, errors };
  }, [vals]);

  const valid = FIELDS.every((f) => !parsed.errors[f.key]);
  const money = useMemo(
    () => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }),
    [currency],
  );

  const r = useMemo(() => {
    if (!valid) return null;
    const v = parsed.out as Record<Key, number>;
    const leads = (v.visitors * v.conversion) / 100;
    const qualified = (leads * v.quality) / 100;
    const customers = (qualified * v.close) / 100;
    const revenue = customers * v.value;
    const gross = (revenue * v.margin) / 100;
    const perLead = leads > 0 ? gross / leads : 0;
    const perCustomer = (v.value * v.margin) / 100;
    const nextConv = Math.min(100, v.conversion + 1);
    const lift = ((v.visitors * nextConv) / 100) * (v.quality / 100) * (v.close / 100) * v.value - revenue;
    return { leads, qualified, customers, revenue, gross, perLead, perCustomer, lift, conv: v.conversion, nextConv, visitors: v.visitors };
  }, [valid, parsed]);

  // One calm, debounced sentence for screen readers instead of announcing every number on each key press.
  useEffect(() => {
    const t = setTimeout(() => {
      setAnnounce(r ? `Revenue potential ${money.format(r.revenue)} a month from ${fmtCount(r.customers)} customers.` : "Some numbers need fixing.");
    }, 700);
    return () => clearTimeout(t);
  }, [r, money]);

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement>) => setVals((p) => ({ ...p, [k]: e.target.value }));
  const changed = FIELDS.some((f) => vals[f.key] !== DEFAULTS[f.key]);
  const symbol = money.formatToParts(0).find((p) => p.type === "currency")?.value ?? "$";

  return (
    <section className={s.calc} aria-labelledby={`${id}-title`}>
      <div className={s.calcHead}>
        <h4 id={`${id}-title`} className={s.calcTitle}>Revenue potential calculator</h4>
        <p className={s.calcIntro}>
          It starts with the example figures used in this article. Replace them with your own monthly numbers to see where the
          biggest gain is. These are hypothetical inputs, not a forecast.
        </p>
      </div>

      <div className={s.calcGrid}>
        <fieldset className={s.calcInputs}>
          <legend className={s.srOnly}>Your numbers</legend>
          {FIELDS.map((f) => {
            const err = parsed.errors[f.key];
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
                    onChange={set(f.key)}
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
          <div className={s.field}>
            <label htmlFor={`${id}-cur`} className={s.fieldLabel}>Currency</label>
            <span className={s.fieldHint}>Changes the symbol only</span>
            <select id={`${id}-cur`} value={currency} onChange={(e) => setCurrency(e.target.value)} className={s.select + " border"}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
            </select>
          </div>
          <div className={s.calcActions}>
            <button type="button" className={s.resetBtn} onClick={() => setVals(DEFAULTS)} disabled={!changed}>
              Reset to the article&rsquo;s example
            </button>
          </div>
        </fieldset>

        <div className={s.calcOut}>
          <ol className={s.funnelRow} aria-label="From visitors to customers, per month">
            <li><b>{r ? fmtCount(r.visitors) : "–"}</b> visitors</li>
            <li><b>{r ? fmtCount(r.leads) : "–"}</b> leads</li>
            <li><b>{r ? fmtCount(r.qualified) : "–"}</b> qualified</li>
            <li><b>{r ? fmtCount(r.customers) : "–"}</b> customers</li>
          </ol>
          <div className={s.bigStat}>
            <span className={s.bigLabel}>Revenue potential a month</span>
            <span className={s.bigValue}>{r ? money.format(r.revenue) : "–"}</span>
          </div>
          <dl className={s.outList}>
            <div>
              <dt>Gross profit a month</dt>
              <dd>{r ? money.format(r.gross) : "–"}</dd>
            </div>
            <div>
              <dt>Gross-profit value of one lead<span>A sensible cost per lead sits well below this</span></dt>
              <dd>{r ? money.format(r.perLead) : "–"}</dd>
            </div>
            <div>
              <dt>Gross profit per customer<span>Pay more than this to win one and the first job loses money</span></dt>
              <dd>{r ? money.format(r.perCustomer) : "–"}</dd>
            </div>
          </dl>
          {r && r.conv < 100 && r.lift > 0 && (
            <p className={s.insight}>
              One more percentage point of conversion ({fmtCount(r.conv)}% to {fmtCount(r.nextConv)}%) adds{" "}
              <b>{money.format(r.lift)}</b> of revenue potential a month, with no extra traffic.
            </p>
          )}
          {!r && <p className={s.insight}>Fix the highlighted numbers to see the results.</p>}
        </div>
      </div>

      <p className={s.calcNote}>
        How it works: visitors × conversion rate × qualified share × close rate × revenue per customer, as in the equation above.
        Gross-profit value of a lead is gross profit divided by leads. It leaves out repeat work, seasonality and how many jobs your team can take.
      </p>
      <p className={s.srOnly} aria-live="polite">{announce}</p>
    </section>
  );
}
