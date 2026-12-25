/* eslint-disable @next/next/no-img-element */
import { ChevronRight } from "lucide-react";
import { preload } from "react-dom";
import { trades, type Data, type Need, type Status } from "./application";
import { answer, clay, labels, type Step } from "./guide";
import { getPackage } from "./catalog";
import s from "./guided.module.css";
import t from "./ticket.module.css";

type Scene = { title: string; end: string; art: string };
type StageProps = {
  data: Data; step: Step; status: Status; steps: Step[]; open: () => void;
  serviceSelected?: boolean;
};

const imageFor = (art: string) => art.startsWith("/") ? art : clay(art);

function scene(d: Data, step: Step, status: Status): Scene {
  const software = d.need === "software";
  const project = getPackage(d.package);
  if (status === "success") return { title: "Ready for", end: "review.", art: "mail" };
  if (status === "loading") return { title: "Saving your", end: "application.", art: "mail" };
  switch (step) {
    case "package":
      return { title: software ? "Built for" : "One service,", end: software ? "your team." : "one goal.",
        art: software ? "focused-laptop" : "56-customer-laptop" };
    case "scope":
      return { title: "What matters", end: "most to you?", art: project?.art || "28-application-form" };
    case "service": return d.need === "package"
      ? { title: "A project", end: "of your own.", art: "56-customer-laptop" } : software
      ? { title: "Software for", end: "your team.", art: "focused-laptop" }
      : { title: "More of the work", end: "you love.", art: "53-furniture-maker" };
    case "business": {
      if (project) return { title: "Tell us about", end: "your business.", art: project.art };
      const trade = trades.findIndex(t => t.name === d.trade);
      const art = ["59-bespoke-furniture", "61-fitted-kitchen", "60-interior-design", "63-curtains-blinds", "65-home-extension", "44-moving-van", "108-vacuum", "28-application-form"][trade];
      return { title: "Tell us about", end: "your business.", art: art || "58-kitchen-fitter" };
    }
    case "location": return { title: "Where you", end: "work.", art: "49-globe" };
    case "revenue": return { title: "A look at", end: "your business.", art: "35-wallet" };
    case "work": {
      const trade = trades.findIndex(t => t.name === d.trade);
      const job = ["53-furniture-maker", "58-kitchen-fitter", "54-interior-designer", "54-interior-designer",
        "110-toolbox", "44-moving-van", "108-vacuum", "110-toolbox"][trade];
      if (d.need === "package") return { title: "Tell us about", end: "your project.", art: "28-application-form" };
      return software
        ? { title: "Built around", end: "your day.", art: "38-laptop" }
        : { title: "More of the jobs", end: "you want.", art: job || "53-furniture-maker" };
    }
    case "contact": return { title: "Let’s stay", end: "in touch.", art: "57-owner-reply" };
  }
}

// A folded application form, with a dark silhouette for small mobile headers.
function DocumentMark() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path fill="currentColor" d="M6 2.4h7.8L20 8.6V19a2.6 2.6 0 0 1-2.6 2.6H6A2.5 2.5 0 0 1 3.5 19V5A2.6 2.6 0 0 1 6 2.4Z"/>
    <path d="M13 2v5.2A1.8 1.8 0 0 0 14.8 9H20Z" stroke="none" fill="var(--lime)"/>
    <path d="M7.8 12.4h8M7.8 16.6H13" stroke="white"/>
  </svg>;
}

// The stamp identifies the service. The illustration above it tells the trade's story.
export function Stamp({ need, done = false }: { need?: Need; done?: boolean }) {
  const stamp = done ? "14-booking-confirmed" : need === "software" ? "02-website" : need === "partnership" ? "18-rising-bars" : "21-contract";
  return <span className={t.stamp} aria-hidden="true" data-saved={done} key={stamp}>
    <span className={t.face}>
      <img src={clay(stamp)} alt="" width="128" height="128" draggable="false"/>
    </span>
    <b>Jadeed Solutions</b>
  </span>;
}

// Keep the letter mounted through the save. The tray appears only on success.
function Mail({ saved }: { saved: boolean }) {
  return <span className={t.mail} data-saved={saved}>
    <img className={t.letter} src={clay("posting-envelope")} alt="" width="420" height="420" draggable="false"/>
    {saved && <img className={t.tray} src={clay("receipt-inbox")} alt="" width="720" height="720" draggable="false"/>}
  </span>;
}

export function ApplicationStage({ data, step, status, steps, open, serviceSelected = true }: StageProps) {
  const { title, end, art } = scene(data, step, status);
  const done = status === "success";
  const current = steps.indexOf(step);
  const next = serviceSelected && steps[current + 1];
  // Warm only the next likely scene, at lower priority than the visible artwork.
  if (next) preload(imageFor(scene(data, next, "idle").art), { as: "image", fetchPriority: "low" });
  if (step === "contact" && !done) {
    for (const name of ["posting-envelope", "receipt-inbox", "14-booking-confirmed"]) {
      preload(clay(name), { as: "image" });
    }
  }
  // Discrete selections animate. Editing free text updates an existing row in place.
  const changes: Record<Step, string> = {
    service: data.need, package: data.package, business: data.trade, location: data.country,
    revenue: /^[A-Z]{3} /.test(data.revenue) ? "estimate" : data.revenue,
    scope: data.scope, work: "work", contact: "contact",
  };
  const rows = steps.map((key, index) => {
    const value = serviceSelected ? answer(data, key) : "";
    return { key, value, show: index <= current || (key !== "contact" && !!value) };
  });
  const latest = rows[current]?.value || rows.filter(row => row.show && row.value).at(-1)?.value || "Choose a service";
  return (
    <aside className={s.stage} data-step={step} aria-label="Application summary" data-status={status}>
      <div className={s.scene}>
        <p className={s.tagline} aria-hidden="true" key={title}>{title} <em>{end}</em></p>
        <div className={t.art} aria-hidden="true" data-art={art} data-project={art.startsWith("/")}>
          {art === "mail" ? <Mail saved={done}/> :
            <img src={imageFor(art)} key={step === "location" ? art + data.country : art} alt="" width="1024" height="1024" draggable="false"/>}
        </div>
        <button type="button" className={t.ticket} disabled={status === "loading"} onClick={open} data-saved={done}
          aria-haspopup="dialog" aria-label={done ? "Your receipt" : "Review your application"}>
          <span className={t.ticketHead}>
            <DocumentMark/>{done ? "Your receipt" : "Your application"}
            <ChevronRight strokeWidth={2.4} size={19} aria-hidden="true" />
          </span>
          <span className={t.perforation} />
          <span className={t.lines}>
            {rows.map(({ key, value, show }) => <span key={key} className={t.slot} data-show={show} aria-hidden={!show}>
              <span className={t.row}>
                <span>{key === "contact" ? "Contact" : labels[key]}</span>
                <strong key={changes[key]} data-empty={!value}>
                  {value || (!serviceSelected ? "Choose a service" : key === step && !done ? "In progress" : "Not added")}
                </strong>
              </span>
            </span>)}
          </span>
          <span className={t.compact} key={done ? "saved" : step + changes[step]}>{done ? "View details" : latest}</span>
          <Stamp need={serviceSelected ? data.need : undefined} done={done}/>
        </button>
      </div>
    </aside>
  );
}
