/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { Check, Info } from "lucide-react";
import { AreaInput } from "./AreaInput";
import { PackageChoices } from "./PackageChoices";
import { allowsSite, briefPlaceholder, getPackage, requiresBrief } from "./catalog";
import { ScopeQuestion } from "./ScopeQuestion";
import extras from "./answers.module.css";
import { CardRail } from "./CardRail";
import { bands, countries, localCurrency, NOT_TRADING, OTHER_TRADE, short, trades, type Data, type Errors, type Need } from "./application";
import { clay, services, thumbnail, type Step } from "./guide";
import s from "./guided.module.css";

type Props = {
  serviceSelected: boolean; review: () => void; reviewJobs: boolean;
  data: Data; step: Step; errors: Errors; explainFit: () => void;
  setArea: (city: string, country: string) => void;
  change: <K extends keyof Data>(field: K, value: Data[K]) => void;
};

// The estimate and the dollar ranges are alternatives. Keep any unfinished
// answer when switching here and only submit the currently visible choice.
function LocalEstimate({ data, change, errors, ranges }: Pick<Props, "data" | "change" | "errors"> & { ranges: React.ReactNode }) {
  const currency = localCurrency(data.country);
  const r = data.revenue;
  const [local, setLocal] = useState(!r.includes("$"));
  const draft = useRef({ estimate: "", range: "" });
  if (!currency) return ranges;
  const starting = r === NOT_TRADING;
  const amount = starting ? "" : r.slice(currency.length + 1).replace(/ a month$/, "");
  function switchMode(next: boolean) {
    if (next === local) return;
    if (!starting) {
      draft.current[local ? "estimate" : "range"] = r;
      change("revenue", next ? draft.current.estimate : draft.current.range);
    }
    setLocal(next);
  }
  return <>
    <div className={s.currency} role="group" aria-label="Choose how to estimate revenue">
      <button type="button" aria-pressed={local} onClick={() => switchMode(true)}>Estimate in {currency}</button>
      <button type="button" aria-pressed={!local} onClick={() => switchMode(false)}>USD ranges</button>
    </div>
    {local ? <div className={s.field}>
      <label htmlFor="estimate">Approximate monthly revenue ({currency})</label>
      <input className="bg-transparent" id="estimate" type="text" inputMode="numeric" name="revenue"
        value={amount} required={!starting} disabled={starting} autoComplete="off" maxLength={15}
        placeholder="Enter a rough amount" aria-invalid={!!errors.revenue} aria-describedby={errors.revenue ? "error-revenue" : undefined}
        onChange={e => {
          const input = e.target.value.trim();
          const digits = /^\d{1,3}(,\d{3})+$/.test(input) ? input.replaceAll(",", "") : input;
          change("revenue", digits ? currency + " " + digits.replace(/^0+(?=\d)/, "") + " a month" : "");
        }} />
      {errors.revenue && <p id="error-revenue" className={s.error}>Enter a whole amount of up to 12 digits or choose “Not trading yet”.</p>}
      <label className={s.consent + " " + s.starting}>
        <input type="checkbox" checked={starting} onChange={() => {
          if (!starting) draft.current.estimate = r;
          change("revenue", starting ? draft.current.estimate : NOT_TRADING);
        }} />
        <span className={s.box} aria-hidden="true"><Check size={17} strokeWidth={3}/></span>
        {NOT_TRADING}
      </label>
    </div> : ranges}
  </>;
}

export function Questions({ data: d, step, errors, change, explainFit, setArea, serviceSelected, review, reviewJobs }: Props) {
  const partnership = d.need === "partnership";
  const briefRequired = !partnership && requiresBrief(d);
  const job = trades.find(t => t.name === d.trade);
  const feedback = (field: keyof Data) => errors[field]
    ? <p id={"error-" + field} className={s.error}>{errors[field]}</p> : null;
  const attributes = (field: keyof Data) => ({
    name: field, "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? "error-" + field : undefined,
  });
  const input = (
    field: "site" | "name" | "email" | "whatsapp" | "industry" | "capacity" | "deadline", label: string, autoComplete: string,
    maxLength: number, placeholder = "",
  ) => {
    const optional = ["site", "whatsapp", "capacity", "deadline"].includes(field);
    return <div className={s.field}>
      <label htmlFor={"field-" + field}>{label}{optional && <span> (optional)</span>}</label>
      <input id={"field-" + field} {...attributes(field)} required={!optional} readOnly={field === "email"}
        className="bg-transparent" type={field === "email" ? "email" : field === "whatsapp" ? "tel" : field === "deadline" ? "date" : "text"}
        min={field === "deadline" ? new Date().toISOString().slice(0, 10) : undefined}
        inputMode={field === "site" ? "url" : undefined} placeholder={placeholder} autoComplete={autoComplete}
        autoCapitalize={field === "email" || field === "site" ? "none" : undefined}
        maxLength={maxLength} value={d[field]} onChange={e => change(field, e.target.value)} />
      {feedback(field)}
    </div>;
  };
  function radio<K extends "trade" | "revenue" | "need">(key: K, value: Data[K]) {
    return <input className={s.radio} {...attributes(key)} type="radio" required
      value={value} checked={(key !== "need" || serviceSelected) && d[key] === value} onChange={() => change(key, value)} />;
  }
  const mark = <span className={s.mark} aria-hidden="true"><Check strokeWidth={3} size={15}/></span>;
  function ranges() {
    return <fieldset className={s.choices}>
      <legend className={s.sr}>Monthly revenue</legend>
      <div className={s.options} data-key="revenue">
        {bands(d.country).map(o => <label key={o} className={s.choice} data-checked={d.revenue === o}>
          {radio("revenue", o)}{mark}<span>{short(o)}</span>
        </label>)}
      </div>
      {feedback("revenue")}
    </fieldset>;
  }
  switch (step) {
    case "service": return <fieldset>
      <legend className={s.sr}>Choose a service</legend>
      {feedback("need")}
      <CardRail names={Object.values(services).map(item => item.name)} label="service" startAll current={serviceSelected ? Object.keys(services).indexOf(d.need) : -1} className={s.services}>
        {(Object.keys(services) as Need[]).map(key => {
          const entry = services[key];
          return <label key={key} className={s.choice} data-checked={serviceSelected && d.need === key}>
            {radio("need", key)}
            <picture>
              <source media="(max-width:850px)" srcSet={clay(key === "software" ? "focused-laptop" : key === "package" ? "39-design-tools" : "53-furniture-maker")}/>
              <img width="92" height="92" src={clay(entry.art)} alt="" />
            </picture>
            <span><strong>{entry.name}</strong><span>{entry.body}</span></span>{mark}
          </label>;
        })}
      </CardRail>
    </fieldset>;
    case "package": return <PackageChoices need={d.need} value={d.package} onChange={key => change("package", key)} error={errors.package}/>;
    case "business": {
      const industry = input("industry", "Business type", "off", 120, "e.g. Dental clinic, bakery or design studio");
      if (!partnership) return industry;
      return <fieldset>
      <legend className={s.sr}>Choose your business type</legend>
      {feedback("trade")}
      <CardRail names={trades.map(t => t.short)} label="business type" current={trades.findIndex(t => t.name === d.trade)} className={s.trades}>
        {trades.map(t => <label key={t.name} className={s.choice} data-checked={d.trade === t.name}>
          {radio("trade", t.name)}
          <img width="200" height="130" src={thumbnail(t.art)} alt="" />
          <span>{t.short.replace(" and ", " & ")}</span>{mark}
        </label>)}
      </CardRail>
      {d.trade === OTHER_TRADE && <div className={extras.extra}>{industry}</div>}
    </fieldset>;
    }
    case "location": return <AreaInput city={d.city} country={d.country} onChange={setArea} error={errors.city ?? errors.country}/>;
    case "revenue": return <div>
      <LocalEstimate data={d} change={change} errors={errors} ranges={ranges()}/>
      <p className={s.qualify} aria-live="polite">
        {d.revenue === NOT_TRADING ? "New businesses can apply. We’ll discuss your plans and capacity." :
          d.revenue.startsWith("Under") ? "You can still apply. We’ll consider the work you’re ready to take on." :
          "This helps us understand the size of your business. We review each application individually."}
      </p>
      <button type="button" className={s.help} aria-haspopup="dialog" onClick={explainFit}>
        <Info size={18} strokeWidth={2.25} aria-hidden="true"/>How we assess your business
      </button>
    </div>;
    case "scope": return <ScopeQuestion data={d} errors={errors} change={change}/>;
    case "work": return <>
      <div className={s.field}>
        {reviewJobs && <p className={extras.change} role="status">Check your notes for this business. We removed the previous job choices.</p>}
        <label htmlFor="field-goals">{partnership ? "Jobs you want" : d.need === "software" ? "Software brief" : "Project brief"}{!briefRequired && <span> (optional)</span>}</label>
        <textarea id="field-goals" {...attributes("goals")} className="bg-transparent" rows={partnership ? 3 : 4}
          value={d.goals} maxLength={3000} required={briefRequired} onChange={e => change("goals", e.target.value)}
          placeholder={partnership ? "Describe a job or choose an example below." : briefPlaceholder(d.package)} />
        {feedback("goals")}
        {partnership && <div className={s.suggestions} role="group" aria-label="Jobs to include">
          {job?.jobs.map(j => {
            const added = d.jobs.includes(j);
            return <button key={j} type="button" aria-pressed={added}
              onClick={() => change("jobs", added ? d.jobs.filter(item => item !== j) : [...d.jobs, j])}>{j}</button>;
          })}
        </div>}
        {feedback("jobs")}
      </div>
      <div className={extras.timing}>
        {allowsSite(d.package, d.detail) && input("site", "Current website", "url", 300, "yourbusiness.com")}
        {partnership ? input("capacity", "Capacity", "off", 120, "e.g. 3 more jobs per week") :
          input("deadline", "Target date", "off", 10)}
      </div>
    </>;
    case "contact": return <>
      <div className={extras.summary}>
        <span>{getPackage(d.package)?.name ?? services[d.need].name}</span>
        <button type="button" aria-haspopup="dialog" className={s.link} onClick={review}>Review &amp; edit</button>
      </div>
      {input("name", "Your name", "name", 120)}
      {input("email", "Verified email", "email", 200, "name@example.com")}
      {d.country && d.country !== "United States" && input("whatsapp", "WhatsApp number", "tel", 40, d.country === countries[2] ? "+971 50 123 4567" : d.country === countries[0] ? "+44 7700 900123" : "Include your country code")}
      <div>
        <label className={s.consent} htmlFor="permission">
          <input id="permission" {...attributes("consent")} type="checkbox" required checked={d.consent} onChange={e => change("consent", e.target.checked)} />
          <span className={s.box} aria-hidden="true"><Check size={17} strokeWidth={3}/></span>
          <span>I agree that Jadeed Solutions can use these details to reply to my application.</span>
        </label>
        {feedback("consent")}
        <div className={s.legal}>
          <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy policy<span className={s.sr}> (opens in a new tab)</span></a>
          <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of service<span className={s.sr}> (opens in a new tab)</span></a>
        </div>
      </div>
    </>;
  }
}
