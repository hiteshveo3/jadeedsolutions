import { useEffect, useRef } from "react";
import { ArrowRight, Pencil, X } from "lucide-react";
import { partnership } from "@/lib/partnership";
import { FilmButton } from "@/components/films/FilmButton";
import { DirectContact } from "./DirectContact";
import { Stamp } from "./ApplicationStage";
import { answer, labels, replyChannel, type Panel, type Step } from "./guide";
import type { Data } from "./application";
import s from "./guided.module.css";

type Props = {
  panel: Panel; close: () => void; placement: "apply" | "contact";
  steps: Step[]; data: Data; done: boolean; current: number; edit: (step: Step) => void;
  serviceSelected?: boolean;
};

export function GuideDialog({ panel, close, placement, steps, data, done, current, edit, serviceSelected = true }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titles = { next: "What happens next?", details: "Reach us directly", review: done ? "Your receipt" : "Your application",
    fit: "How we assess a partnership", pricing: "How pricing works" };
  useEffect(() => {
    const node = dialog.current!;
    const old = document.body.style.overflow;
    const trigger = document.activeElement;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = old;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog className={s.dialog} data-panel={panel} aria-labelledby="panel-title" ref={dialog}
      onCancel={e => { e.preventDefault(); close(); }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className={s.sheet}>
        <div className={s.dialogTitle}>
          <h2 id="panel-title">{titles[panel]}</h2>
          <button type="button" aria-label="Close" onClick={close}>
            <X size={24} strokeWidth={2.3} aria-hidden="true" />
          </button>
        </div>
        {panel === "details" && <>
          <FilmButton film="team" />
          <DirectContact placement={placement} />
          <a className={s.link} href="/contact/details" target="_blank" rel="noopener noreferrer">Open contact page <ArrowRight size={19} strokeWidth={2.3} aria-hidden="true"/></a>
        </>}
        {panel === "next" && <>
          <FilmButton film="how-it-works" />
          <ol className={s.process}>
            <li><strong>{done ? "Your application is saved." : "We read your application."}</strong>Sameer reviews {!serviceSelected ? "what your business needs and whether we can help." : data.need !== "partnership" ? "your project brief and whether we can help." : "your business, the jobs you want and your capacity for new work."}</li>
            <li><strong>We get in touch if we can help.</strong>
              {replyChannel(data) === "WhatsApp" ? "We’ll message you on WhatsApp and use email as a backup." : "We’ll email you with the next steps."}</li>
            <li><strong>You decide whether to go ahead.</strong>
              {!serviceSelected ? "We agree on the work, costs and terms in writing before we start." : data.need === "software" ? "We’ll set out the scope and a fixed price before we build." : data.need === "package" ? "We’ll confirm what’s included and quote for your project in writing." : "We agree how to track work, what it costs and the terms in writing before we start."}</li>
          </ol>
          <div className={s.dialogLinks}>
            <a className={s.link} href="/how-it-works" target="_blank" rel="noopener noreferrer">How it works</a>
            <a className={s.link} href="/pricing" target="_blank" rel="noopener noreferrer">Partnership pricing</a>
            <a className={s.link} href="/terms" target="_blank" rel="noopener noreferrer">Terms of service</a>
          </div>
        </>}
        {panel === "fit" && <>
          <FilmButton film="fit" />
          <ol className={s.process}>
            <li><strong>Use a typical month.</strong>
              Estimate total business revenue before expenses. If work is seasonal, use a monthly average. Choose “Not trading yet” if you haven’t started.</li>
            <li><strong>Every application gets a review.</strong>
              Low revenue doesn’t rule you out. An honest estimate helps us understand your scale. We also consider margins, how you handle enquiries and how much work you can take on.</li>
            <li><strong>We check the details privately.</strong>
              We’ll discuss how you describe services, give customers clear prices, estimates or quotes, and track paid work. We may later ask for business records, registration or licences relevant to your location and trade.</li>
          </ol>
          <a className={s.link} href="/pricing" target="_blank" rel="noopener noreferrer">Partnership pricing</a>
        </>}
        {panel === "pricing" && <>
          <FilmButton film="pricing" />
          <ol className={s.process}>
            <li><strong>Growth Partnership</strong>
              We agree the rate and an initial {partnership.minimumTermMonths}-month term in writing. Small and new businesses pay up to {partnership.feePercent}% of eligible payments collected for completed work from customers we bring you. Selected larger businesses can agree {partnership.largeFeePercent}%.</li>
            <li><strong>Software only</strong>
              We quote a fixed price for your build once we know what your team needs.</li>
            <li><strong>Separate service packages</strong>
              Service packages start at US$600. We’ll quote for your website, SEO or ads based on the scope. This is separate from a partnership or custom software quote.</li>
          </ol>
          <div className={s.dialogLinks}>
            <a className={s.link} href="/pricing" target="_blank" rel="noopener noreferrer">Partnership pricing</a>
            <a className={s.link} href="/terms" target="_blank" rel="noopener noreferrer">Terms of service</a>
          </div>
        </>}
        {panel === "review" && <>
          <div className={s.reviewStamp}><Stamp need={serviceSelected ? data.need : undefined} done={done}/></div>
          {!serviceSelected ? <p className={s.reviewEmpty}>Choose a service to start. You can review and edit your answers here before sending.</p> : <dl className={s.review}>
            {steps.map((step, i) => <div key={step}>
              <dt>{labels[step]}</dt>
              <dd>{answer(data, step, true) || (done || i < current ? "Skipped" : "Not added yet")}</dd>
              {!done && i <= current && <dd>
                <button type="button" aria-label={"Edit " + labels[step].toLowerCase()} onClick={() => edit(step)}>
                  <Pencil size={16} strokeWidth={2.3} aria-hidden="true"/>Edit
                </button>
              </dd>}
            </div>)}
            {data.email.trim() && <div><dt>Reply by</dt><dd>{replyChannel(data)}</dd></div>}
          </dl>}
          <button className={s.next} type="button" onClick={close}>{done ? "Close receipt" : "Back to form"}</button>
        </>}
      </div>
    </dialog>
  );
}
