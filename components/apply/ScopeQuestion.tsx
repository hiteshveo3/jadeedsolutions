"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { localCurrency, type Data, type Errors } from "./application";
import { displayArea } from "./area";
import { adCurrencies, getPackage, isCampaign, platforms, siteTypes } from "./catalog";
import s from "./guided.module.css";
import c from "./scope.module.css";

type Props = {
  data: Data;
  errors: Errors;
  change: <K extends keyof Data>(field: K, value: Data[K]) => void;
};

function Choices({ name, title, options, value, select, error, hint, optional }: {
  name: "scope" | "detail";
  title: string;
  options: string[];
  value: string;
  select: (value: string) => void;
  error?: string;
  hint?: string;
  optional?: boolean;
}) {
  return (
    <fieldset aria-invalid={!!error} className={c.group}>
      <legend className={name === "scope" ? s.sr : c.legend}>{title}</legend>
      {error && <p id={"error-" + name} className={c.error}>{error}</p>}
      <div className={c.grid}>
        {options.map((option, i) => <label className={s.choice} key={option} data-checked={value === option}>
          <input className={s.radio} type="radio" name={name} value={option}
            checked={value === option} onChange={() => select(option)} required={!optional}
            aria-describedby={error ? "error-" + name : undefined}/>
          <span className={s.mark} aria-hidden="true"><Check size={15} strokeWidth={3}/></span>
          <span>{option}{!i && hint && <small>{hint}</small>}</span>
        </label>)}
      </div>
    </fieldset>
  );
}

function AdSpend({ data, change, errors }: Props) {
  const undecided = data.detail === "Not decided";
  const [initial, ...parts] = undecided ? [] : data.detail.split(" ");
  const [currency, setCurrency] = useState(() => initial ||
    (data.country === "United Kingdom" ? "GBP" : localCurrency(data.country)) || "USD");
  const amount = parts.join(" ");
  function update(raw: string) {
    const trimmed = raw.trim();
    const digits = /^\d{1,3}(,\d{3})+$/.test(trimmed) ? trimmed.replaceAll(",", "") : trimmed;
    change("detail", digits ? currency + " " + digits.replace(/^0+(?=\d)/, "") : "");
  }
  return <div className={s.field}>
    <label htmlFor="scope-spend">Monthly ad spend <span>(optional)</span></label>
    <div className={c.amount}>
      <select aria-label="Ad spend currency" value={currency} disabled={undecided}
        onChange={e => {
          setCurrency(e.target.value);
          if (amount) change("detail", e.target.value + " " + amount);
        }}>
        {adCurrencies.map(unit => <option key={unit} value={unit}>{unit}</option>)}
      </select>
      <input type="text" id="scope-spend" name="detail" inputMode="numeric" autoComplete="off"
        value={amount} disabled={undecided} maxLength={15} onChange={e => update(e.target.value)}
        aria-invalid={!!errors.detail} aria-describedby={errors.detail ? "error-detail" : undefined}
        placeholder="Whole amount"/>
    </div>
    {errors.detail && <p id="error-detail" className={s.error}>{errors.detail}</p>}
    <label className={s.consent + " " + s.starting}>
      <input type="checkbox" checked={undecided} onChange={() => change("detail", undecided ? "" : "Not decided")}/>
      <span className={s.box} aria-hidden="true"><Check size={17} strokeWidth={3}/></span>
      Not decided
    </label>
  </div>;
}

function OptionalDetail(props: Props) {
  const { data, errors, change } = props;
  const [expanded, setExpanded] = useState(!!data.detail);
  const campaign = isCampaign(data.package);
  const open = expanded || !!errors.detail;
  const label = campaign ? "monthly ad spend" : "phone platforms";
  return <div>
    <button type="button" aria-controls="scope-extra" aria-expanded={open} className={c.toggle}
      onClick={() => {
        if (open && (data.detail || errors.detail)) change("detail", "");
        setExpanded(!open);
      }}>
      <ChevronDown size={18} aria-hidden="true"/>
      {open ? (data.detail ? "Remove " : "Hide ") + label : "Add " + label + " (optional)"}
    </button>
    <div id="scope-extra" hidden={!open} className={c.extra}>
      {open && (campaign ? <AdSpend {...props}/> :
        <Choices name="detail" title="Which phones should it work on?" options={platforms} optional
          value={data.detail} select={value => change("detail", value)} error={errors.detail}/>)}
    </div>
  </div>;
}

export function ScopeQuestion(props: Props) {
  const { data, errors, change } = props;
  const item = getPackage(data.package);
  if (!item || item.need !== data.need) return null;
  const seo = item.key === "seo";
  return <div className={c.scope}>
    <Choices name="scope" title={item.scope[0]} options={item.choices} error={errors.scope}
      value={data.scope} select={value => change("scope", value)}
      hint={seo ? displayArea(data.city, data.country) : undefined}/>
    {data.scope && item.key === "website" &&
      <Choices name="detail" title="Are you starting fresh?" options={siteTypes}
        value={data.detail} select={value => change("detail", value)} error={errors.detail}/>}
    {seo && data.scope === "More towns" && <div className={s.field}>
      <label htmlFor="scope-towns">Which other towns or areas?</label>
      <input type="text" name="detail" id="scope-towns" required maxLength={120} autoComplete="off"
        value={data.detail} onChange={e => change("detail", e.target.value)}
        aria-invalid={!!errors.detail} aria-describedby={errors.detail ? "error-detail" : undefined}
        placeholder="For example, North York and York Mills"/>
      {errors.detail && <p id="error-detail" className={s.error}>{errors.detail}</p>}
    </div>}
    {seo && data.scope === "Wider search" && <p role="status" className={c.hint}>
      We’ll review wider coverage separately before quoting. You can describe the audience in your brief.
    </p>}
    {seo && data.scope === "Help me decide" && <p role="status" className={c.hint}>
      Tell us what you offer in the next step. We can suggest where to start.
    </p>}
    {data.scope && (isCampaign(item.key) || item.key === "app") && <OptionalDetail {...props}/>}
  </div>;
}
