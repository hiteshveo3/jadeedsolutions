"use client";
import { Wordmark } from "@/components/Wordmark";
import { siteConfig } from "@/lib/site";

import { FilmButton } from "@/components/films/FilmButton";
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info, LoaderCircle } from "lucide-react";
import { clearApplicationAttempt, countries, createApplicationSender, empty, isUS, localCurrency, track, type ApplicationReceipt, type Placement, type Data, type Errors, type Status } from "./application";
import { check, labels, replyChannel, stepsFor, type Panel, type Step } from "./guide";
import { briefPrompt, getPackage, scopePrompt } from "./catalog";
import { cleanDrafts, updateAnswer, updateArea } from "./drafts";
import { RailPreviewContext, useApplicationDock } from "./CardRail";
import { ApplicationRecovery, ReceiptSummary } from "./ApplicationRecovery";
import { ApplicationStage } from "./ApplicationStage";
import { GuideDialog } from "./GuideDialog";
import { Questions } from "./Questions";
import s from "./guided.module.css";

type Props = {
  placement: "contact" | "apply";
  entry?: { data: Data; placement: Placement; skipService: boolean; returnHref?: string };
  applicant?: { name: string; email: string };
};
const stepByField: Record<keyof Data, Step> = {
  trade: "business", industry: "business", need: "service", package: "package",
  country: "location", city: "location", revenue: "revenue", scope: "scope", detail: "scope",
  jobs: "work", goals: "work", capacity: "work", deadline: "work", site: "work",
  name: "contact", email: "contact", whatsapp: "contact", consent: "contact",
};

export function GuidedApplication({ placement, entry, applicant }: Props) {
  const source = entry?.placement ?? placement;
  const initial = entry?.data ?? empty;
  const [data, setData] = useState<Data>(() => ({ ...initial, ...applicant }));
  const [step, setStep] = useState<Step>(() => {
    if (initial.need !== "partnership" && (!applicant || !initial.package)) return "package";
    return applicant && entry?.skipService ? "business" : "service";
  });
  const [ready, setReady] = useState(false);
  const [serviceSelected, setServiceSelected] = useState(!!entry?.skipService);
  const [browsingOther, setBrowsingOther] = useState(false);
  const [receipt, setReceipt] = useState<ApplicationReceipt | null>(null);
  const [reviewJobs, setReviewJobs] = useState(false);
  const affected = useRef(new Set<Step>());
  const [needLogin, setNeedLogin] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const [panel, setPanel] = useState<Panel | null>(null);
  const [resume, setResume] = useState<Step | null>(null);
  const drafts = useRef(cleanDrafts());
  const started = useRef(false);
  const sending = useRef(false);
  const send = useRef(createApplicationSender());
  const [slow, setSlow] = useState(false);
  const focusHeading = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const alert = useRef<HTMLDivElement>(null);
  const software = data.need === "software";
  const standalone = data.need === "package";
  const selection = getPackage(data.package);
  const signInFirst = !applicant && (step === "package" || data.need === "partnership");
  const steps = stepsFor(data.need);
  const current = steps.indexOf(step);
  const busy = status === "loading";
  const done = status === "success";
  useApplicationDock(form, step, done);
  const choice = step === "service" ? "service" : step === "package" ? "project" :
    step === "business" && data.need === "partnership" ? "business" : "";
  const missingChoice = step === "service" ? !serviceSelected : step === "package" ? !selection : step === "business" && !data.trade;
  const choose = choice && (browsingOther || missingChoice) ? "Choose a " + choice : "";
  const currency = localCurrency(data.country);
  const questions: Record<Step, [string, string]> = {
    service: [source === "contact" ? "Talk to Jadeed" : "Choose your service", applicant ? "Free to apply. No call to book." : "Choose a service, then sign in to apply. Selected applicants usually receive a written review in about five working days."],
    package: software
      ? ["What should we build?", "Choose a starting point. We’ll quote a fixed price for your brief."]
      : selection ? [`Confirm your ${selection.name} request`, `${selection.name} is selected. Packages start at US$600; the price depends on the work you need.`]
      : ["Which service?", "Packages start at US$600. The price depends on the work you need."],
    business: ["What do you do?", data.need === "partnership" ? "Choose the closest match for your business." : "Tell us what your business does in a few words."],
    location: ["Where do you work?", "Enter a city, country or the area you serve."],
    revenue: ["Your monthly revenue", currency ? "Estimate a typical month before expenses." :
      "Estimate a typical month before expenses, in " + (data.country === countries[0] ? "pounds (GBP)." : "US dollars (USD).")],
    scope: scopePrompt(data.package),
    work: data.need !== "partnership" ? briefPrompt(data.package) :
      ["Which jobs would you like?", "Choose an example or describe a job in your own words."],
    contact: ["Where should we reply?", !data.country ? "We’ll reply to your verified email address." : isUS(data.country) ? "We reply to US businesses by email." :
      data.whatsapp.trim() ? "We’ll use WhatsApp, with email as a backup." : "We’ll email you. Add a number if you prefer WhatsApp."],
  };

  useLayoutEffect(() => {
    // The server-rendered radio can be selected before React attaches its listeners.
    // Keep that choice when hydrating a slow first visit.
    const selected = form.current?.querySelector<HTMLInputElement>('input[type="radio"]:checked');
    setReady(true);
    const industry = form.current?.querySelector<HTMLInputElement>('input[name="industry"]')?.value;
    if (industry) setData(d => updateAnswer(d, "industry", industry, drafts.current));
    if (!selected) return;
    if (selected.name === "need") setServiceSelected(true);
    const { name, value } = selected;
    setData(previous => {
      if (name === "need" && (value === "partnership" || value === "software" || value === "package")) {
        return value === previous.need ? previous : { ...previous, need: value, package: "" };
      }
      // Returning from sign-in can start on the business or package screen.
      if (name === "trade" && value !== previous.trade) return { ...previous, trade: value };
      if (name === "package" && value !== previous.package && getPackage(value)?.need === previous.need) {
        return { ...previous, package: value };
      }
      return previous;
    });
  }, []);

  useEffect(() => {
    if (!focusHeading.current) return;
    focusHeading.current = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    title.current?.focus({ preventScroll: true });
  }, [step, done, panel]);

  useEffect(() => {
    if (status === "failed") {
      alert.current?.focus();
      alert.current?.scrollIntoView({ block: "nearest" });
    }
  }, [status]);

  useEffect(() => {
    if (!busy) { setSlow(false); return; }
    const timer = setTimeout(() => setSlow(true), 3000);
    return () => clearTimeout(timer);
  }, [busy]);

  function start() {
    if (!started.current) {
      started.current = true;
      track("form_start", source);
    }
  }

  function change<K extends keyof Data>(field: K, value: Data[K]) {
    if (sending.current) return;
    start();
    if (status === "failed") setStatus("idle");
    if (field === "need") setServiceSelected(true);
    const next = updateAnswer(data, field, value, drafts.current);
    if (data.need !== next.need) {
      affected.current.clear();
      if (next.need !== "partnership") affected.current.add("package");
      affected.current.add("business");
      affected.current.add(next.need === "partnership" ? "revenue" : "scope");
      affected.current.add("work");
      if (resume && !stepsFor(next.need).includes(resume)) setResume("work");
    }
    if (data.package !== next.package && next.package) {
      affected.current.add("scope");
      affected.current.add("work");
    }
    if ((field === "trade" || field === "industry") && next !== data) {
      if (data.jobs.length) setReviewJobs(true);
      affected.current.add("work");
    }
    if (field === "scope" || field === "detail") affected.current.add("work");
    setData(next);
    setErrors(previous => {
      const copy = { ...previous };
      delete copy[field];
      if (field === "scope") delete copy.detail;
      if (field === "trade") delete copy.industry;
      return copy;
    });
  }

  function setArea(city: string, country: string) {
    if (sending.current) return;
    start();
    if (data.need === "partnership" && data.country !== country && data.revenue) affected.current.add("revenue");
    setData(updateArea(data, city, country, drafts.current));
    setErrors({});
  }

  function loginHref() {
    // Start with server-validated, public catalogue selections only. No typed
    // answers, email address or application identifiers belong in a return URL.
    const target = new URL(entry?.returnHref ?? "/" + placement, window.location.origin);
    target.searchParams.set("from", source);
    target.searchParams.set("service", data.need);
    if (data.need !== "partnership") {
      for (const key of ["example", "market", "area", "journey"]) target.searchParams.delete(key);
    }
    if (selection) target.searchParams.set("package", selection.key);
    else target.searchParams.delete("package");
    return "/app/login?next=" + encodeURIComponent(target.pathname + target.search);
  }

  function go(to: Step) {
    focusHeading.current = true;
    setBrowsingOther(false);
    setStep(to);
    setPanel(null);
    setErrors({});
    setStatus("idle");
  }

  function edit(to: Step) {
    if (sending.current) return;
    if (to !== step) setResume(resume ?? step);
    go(to);
  }

  function reset() {
    clearApplicationAttempt();
    setReceipt(null);
    setServiceSelected(false);
    setReviewJobs(false);
    setNeedLogin(false);
    affected.current.clear();
    send.current = createApplicationSender();
    started.current = false;
    drafts.current = cleanDrafts();
    setData({ ...empty, ...applicant });
    setResume(null);
    go("service");
  }

  function showErrors(invalid: Errors) {
    const first = Object.keys(invalid)[0];
    setErrors(invalid);
    requestAnimationFrame(() => {
      const name = first === "country" ? "city" : first;
      const root = form.current;
      const control = root?.querySelector<HTMLElement>('[data-preview=true] [name="' + name + '"]') ??
        root?.querySelector<HTMLElement>('[name="' + name + '"]');
      control?.focus({ preventScroll: true });
      const error = root?.querySelector<HTMLElement>("#error-" + name);
      if (control?.closest("[data-rail]")) {
        error?.scrollIntoView({ block: "nearest", behavior: "instant" });
      } else {
        (control?.closest("label, div") ?? control)?.scrollIntoView({ block: "nearest", behavior: "instant" });
        error?.scrollIntoView({ block: "nearest", behavior: "instant" });
      }
    });
  }

  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || sending.current || done) return;
    start();
    if (choose) {
      const field = step === "service" ? "need" : step === "package" ? "package" : "trade";
      showErrors({ [field]: choose + " to continue." });
      return;
    }
    const invalid = check(step, data);
    if (Object.keys(invalid).length) return showErrors(invalid);
    if (!applicant && (step !== "service" || data.need === "partnership")) {
      window.location.assign(loginHref());
      return;
    }
    affected.current.delete(step);
    if (step === "work") setReviewJobs(false);
    if (step !== "contact") {
      const target = resume && steps.indexOf(resume) > current ? steps.indexOf(resume) : current + 1;
      const missing = steps.slice(current + 1, target).find(key => affected.current.has(key) || Object.keys(check(key, data)).length);
      if (!missing) setResume(null);
      go(missing ?? steps[target]);
      return;
    }
    for (const key of steps.slice(0, -1)) {
      const issues = check(key, data);
      if (Object.keys(issues).length || affected.current.has(key)) {
        setResume("contact");
        go(key);
        if (Object.keys(issues).length) showErrors(issues);
        return;
      }
    }

    const honeypot = (event.currentTarget.elements.namedItem("website") as HTMLInputElement)?.value ?? "";
    setNeedLogin(false);
    sending.current = true;
    setStatus("loading");
    try {
      if (process.env.NODE_ENV === "development" && new URLSearchParams(location.search).get("fail") === "1") {
        throw new Error("Local failure preview");
      }
      const response = await send.current(data, source, honeypot);
      if (!response.ok) {
        if (response.field) {
          const field = response.field;
          const target = stepByField[field];
          if (steps.includes(target)) {
            if (target !== "contact") { setResume("contact"); go(target); }
            else setStatus("idle");
            showErrors({ [field]: field === "email" ? "Please check your email address." : "Check this answer and try again." });
            return;
          }
        }
        setNeedLogin(!!response.login);
        setFailure(response.message);
        setStatus("failed");
        return;
      }
      setPanel(null);
      focusHeading.current = true;
      setReceipt(response.receipt);
      setStatus("success");
    } catch {
      setFailure("We couldn’t confirm receipt. Check your connection and try again.");
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  }

  return (
    <main className={s.guide} data-view={done ? "received" : step} id={placement === "contact" ? "form" : "apply"}>
      <div className={s.identity}>
        <Link href="/" prefetch={false} className={s.brand} aria-label="Jadeed Solutions home">
<Wordmark size={20} />
        </Link>
        <a className={s.link} href="/contact/details" aria-haspopup="dialog" onClick={e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          setPanel("details");
        }}>Reach us directly <ArrowUpRight size={19} strokeWidth={2.3} aria-hidden="true"/></a>
      </div>
      <ApplicationStage serviceSelected={serviceSelected} data={data} steps={steps} step={step} status={status} open={() => setPanel("review")} />
      <section className={s.desk} aria-labelledby="question">
        {done ? <div className={s.received} role="status">
          <div className={s.saved}>Application received</div>
          <h1 ref={title} tabIndex={-1} id="question">{data.name.trim().split(/\s+/)[0].length <= 24 ? `Thank you, ${data.name.trim().split(/\s+/)[0]}.` : "Thank you."}</h1>
          <p>We’ve saved your application. Sameer will review your {software ? "software brief" : standalone ? "project brief" : "business"} and reply {replyChannel(data) === "Email" ? "by email" : "on WhatsApp"} if we can help.</p>
          <div className={s.access}>
            <ReceiptSummary receipt={receipt}/>
            <a href="/app/applications" target="_blank" rel="noopener noreferrer" className={s.next}>View dashboard receipt <ArrowUpRight size={21} aria-hidden="true"/><span className={s.sr}> (opens in a new tab)</span></a>
            <p className={s.mailNote}>Your confirmation email may arrive later.</p>
          </div>
          <div className={s.dialogLinks}>
            <Link href="/" className={s.link}>Back to home</Link>
            <button type="button" className={s.link} onClick={reset}>Start another application</button>
          </div>
        </div> : <>
          {placement === "contact" && <p className={s.ways}>
            <span>Prefer to talk?</span>
            <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={`mailto:${siteConfig.email}`}>Email</a>
            <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>
          </p>}
          <ApplicationRecovery signedIn={!!applicant} failed={status === "failed"} onStartAnother={reset}/>
          <div className={s.progress}>
            <div className={s.progressText} aria-live="polite" aria-atomic="true">
              <span>{serviceSelected ? "Step " + (current + 1) + " of " + steps.length : "Start here"}</span><span>{labels[step]}</span>
            </div>
            <div className={s.track} aria-hidden="true">{(serviceSelected ? steps : ["service"]).map((name, i) =>
              <i key={name} data-active={serviceSelected && i <= current} />)}</div>
          </div>
          <div className={s.sr} role="status" aria-atomic="true">
            {busy ? (slow ? "Still saving. Please keep this page open." : "Saving your application.") : ""}
          </div>
          <form key={step} data-step={step} className={s.form} ref={form} method="post" noValidate onSubmit={advance} aria-busy={busy}>
            <div className={s.question}>
              <h1 id="question" ref={title} tabIndex={-1}>{questions[step][0]}</h1>
              <div className={s.intro}>
                {step === "service" && <FilmButton film="fit" />}
                <p>{busy && slow ? "Still saving. Please keep this page open." : questions[step][1]}</p>
                {step === "package" && !software && selection && <button className={s.help} type="button" onClick={() => go("service")}>Change service</button>}
                {step === "service" && <button className={s.help} type="button" aria-haspopup="dialog" onClick={() => setPanel("pricing")}>
                  <Info size={18} strokeWidth={2.25} aria-hidden="true"/>How pricing works
                </button>}
              </div>
            </div>
            <input type="text" name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" className={s.sr + " bg-transparent"} />
            <fieldset disabled={busy} className={s.fields}>
              <RailPreviewContext.Provider value={setBrowsingOther}>
                <Questions step={step} data={data} serviceSelected={serviceSelected} reviewJobs={reviewJobs}
                  errors={errors} change={change} setArea={setArea} review={() => setPanel("review")} explainFit={() => setPanel("fit")} />
              </RailPreviewContext.Provider>
            </fieldset>
            {status === "failed" && <div ref={alert} role="alert" className={s.failure} tabIndex={-1}>
              {failure}
              {needLogin && <a className={s.link} target="_blank" rel="noopener noreferrer" href={loginHref() + "&resume=1"}>Sign in again <ArrowUpRight size={16} aria-hidden="true"/></a>}
            </div>}
            <div className={s.actions}>
              {current === 0 ?
                <button type="button" className={s.help} aria-haspopup="dialog" onClick={() => setPanel("next")}>
                  <Info size={19} strokeWidth={2.25} aria-hidden="true"/>What happens next?
                </button> :
                <button type="button" className={s.back} disabled={busy} onClick={() => { setResume(null); go(steps[current - 1]); }}>
                  <ArrowLeft size={20} strokeWidth={2.3} aria-hidden="true"/>Back
                </button>}
              <button type="submit" disabled={!ready || busy} className={s.next}>
                {busy ? <><LoaderCircle className={s.spinner} size={20} aria-hidden="true"/>Saving…</> : status === "failed" ? "Try again" : choose ? choose : signInFirst ? "Sign in to apply" : step === "contact" ? "Send application" :
                  resume && steps.includes(resume) ? "Save changes" : step === "service" && data.need !== "partnership" ? "View packages" : "Continue"}
                {!busy && <ArrowRight size={21} strokeWidth={2.3} aria-hidden="true"/>}
              </button>
            </div>
          </form>
        </>}
      </section>
      <div className={s.notes}>
        {current > 0 && <button className={s.link} type="button" aria-haspopup="dialog" onClick={() => setPanel("next")}>What happens next?</button>}
        {step !== "service" && <button className={s.link} type="button" aria-haspopup="dialog" onClick={() => setPanel("pricing")}>How pricing works</button>}
        {(done || step !== "contact") && <>
          <a className={s.link} href="/privacy" target="_blank" rel="noopener noreferrer">Privacy<span className={s.sr}> (opens in a new tab)</span></a>
          <a className={s.link} href="/terms" target="_blank" rel="noopener noreferrer">Terms<span className={s.sr}> (opens in a new tab)</span></a>
        </>}
      </div>
      {panel && <GuideDialog serviceSelected={serviceSelected} panel={panel} data={data} placement={placement} current={current} steps={steps}
        done={done} close={() => setPanel(null)} edit={edit} />}
    </main>
  );
}
