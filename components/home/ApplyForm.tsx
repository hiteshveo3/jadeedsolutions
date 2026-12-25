"use client";

import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { CardRail } from "@/components/apply/CardRail";
import { clay, services } from "@/components/apply/guide";
import type { Need, Placement } from "@/components/apply/application";
import s from "@/components/apply/apply.module.css";

export type { Placement } from "@/components/apply/application";

// Keep the public #apply entry points. Only the dedicated guided form collects
// answers or submits a request. Each card records one explicit service choice.
export function ApplyForm({ placement = "home" }: { placement?: Placement }) {
  return (
    <div className={s.entry}>
      <h3>What do you need?</h3>
      <p>Choose a service, then sign in to apply. It’s free.</p>
      <CardRail className={s.options} current={-1} label="service">
        {(Object.keys(services) as Need[]).map(need => {
          const service = services[need];
          return (
            <a key={need} className={s.choice} href={`/apply?from=${placement}&service=${need}`} rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={clay(service.art)} width="166" height="166" alt="" loading="lazy" decoding="async" draggable="false" />
              <span><strong>{service.name}</strong><span>{service.body}</span></span>
              <ArrowRight size={21} strokeWidth={2.25} aria-hidden="true" />
            </a>
          );
        })}
      </CardRail>
      <div className={s.links}>
        <a href="/pricing" rel="noreferrer">Partnership pricing</a>
        <a href="/privacy" rel="noreferrer">Privacy</a>
        <a href="/terms" rel="noreferrer">Terms</a>
      </div>
      <div className={s.contact}>
        <span>Have a question?</span>
        <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => {
          try { (window.dataLayer ||= []).push({ event: "whatsapp_tap", placement }); } catch { /* optional analytics */ }
        }}>Message us on WhatsApp<span className={s.sr}> (opens in a new tab)</span></a>
      </div>
    </div>
  );
}
