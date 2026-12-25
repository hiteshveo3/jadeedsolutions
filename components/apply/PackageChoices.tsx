"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Info, X } from "lucide-react";
import type { Need } from "./application";
import { CardRail } from "./CardRail";
import { packagesFor, type ApplicationPackage } from "./catalog";
import ui from "./guided.module.css";
import s from "./packages.module.css";

type Props = {
  need: Need;
  value: string;
  onChange: (key: string) => void;
  error?: string;
};

// Compare example scopes without changing the selected radio or leaving the application.
function PackageGuide({ options, initial, close }: {
  options: ApplicationPackage[];
  initial: string;
  close: () => void;
}) {
  const content = useRef<HTMLDialogElement>(null);
  const title = useId();
  const [current, setCurrent] = useState(initial);
  useEffect(() => {
    const dialog = content.current!;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);
  return <dialog className={ui.dialog} ref={content} aria-labelledby={title}
    onCancel={event => { event.preventDefault(); close(); }}
    onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className={ui.sheet}>
      <div className={ui.dialogTitle}>
        <h2 id={title}>What’s included?</h2>
        <button type="button" aria-label="Close" onClick={close}><X size={24} aria-hidden="true"/></button>
      </div>
      <p className={s.intro}>These are examples. We’ll confirm the work and price in writing after reviewing your brief.</p>
      {options.map(item => {
        const open = current === item.key;
        const section = title + "-" + item.key;
        return <div className={s.entry} key={item.key}>
          <button type="button" aria-expanded={open} aria-controls={section}
            onClick={e => {
              setCurrent(open ? "" : item.key);
              const heading = e.currentTarget;
              requestAnimationFrame(() => {
                if (heading.isConnected && !open) heading.scrollIntoView({ block: "nearest" });
              });
            }}>
            <Image width={42} height={42} unoptimized src={item.art} alt=""/>
            <strong>{item.name}</strong>
            <ChevronDown size={20} aria-hidden="true"/>
          </button>
          <div id={section} hidden={!open} className={s.inside}>
            <p>{item.example}</p>
            <strong>{item.price}</strong>
            <p>{item.quote}</p>
            <p>{item.note}</p>
          </div>
        </div>;
      })}
      <button type="button" className={ui.next} onClick={close}>Back to choices</button>
    </div>
  </dialog>;
}

export function PackageChoices({ need, value, onChange, error }: Props) {
  const options = packagesFor(need);
  const current = options.findIndex(item => item.key === value);
  const [guide, setGuide] = useState("");
  const container = useRef<HTMLFieldSetElement>(null);
  function explain() {
    // A phone user may be browsing another card without selecting it.
    const preview = container.current?.querySelector<HTMLInputElement>('[data-preview="true"] input');
    setGuide(preview?.value || value || options[0]?.key || "");
  }
  return (
    <fieldset className={s.packages} aria-invalid={!!error} ref={container}>
      <legend className={s.sr}>{need === "software" ? "Choose a software project" : "Choose a service package"}</legend>
      {error && <p id="error-package" className={s.error}>{error}</p>}
      <CardRail names={options.map(item => item.name)} className={s.list} current={current} label={need === "software" ? "software project" : "package"}>
        {options.map(item => (
          <label key={item.key} className={s.card} data-checked={value === item.key}>
            <input className={s.sr} type="radio" name="package" value={item.key} required
              checked={value === item.key} onChange={() => onChange(item.key)}
              aria-describedby={error ? "error-package" : undefined} />
            <Image className={s.picture} unoptimized src={item.art} alt="" width={360} height={360}
              sizes="(max-width: 850px) 21svh, 66px" draggable={false} />
            <span className={s.heading}><strong>{item.name}</strong></span>
            <span className={s.description}>{item.description}</span>
            <span className={s.price}>{item.price}</span>
            <span className={s.check} aria-hidden="true"><Check size={15} strokeWidth={3} /></span>
          </label>
        ))}
      </CardRail>
      <button type="button" className={s.explain} aria-haspopup="dialog" onClick={explain}>
        <Info size={18} strokeWidth={2.2} aria-hidden="true"/>What’s included?
      </button>
      {guide && <PackageGuide options={options} initial={guide} close={() => setGuide("")}/>}
    </fieldset>
  );
}
