"use client";
/* Homepage FAQ (20 Dec 2026): questions sorted into three topics, each card shows its short answer
   before it is opened. All topics stay in the HTML (hidden, not removed) for search engines. */
import { useState } from "react";
import { ArrowRight, Shop, DocumentText, Wallet2 } from "@/components/glyphs";
import { homeFaqGroups } from "./faqGroups";

const icons = [Wallet2, Shop, DocumentText];
const ic = { variant: "Linear" as const, color: "currentColor", "aria-hidden": true };

export function FaqBoard({ faqs }: { faqs: [string, string][] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-10">
      <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
        <div className="flex gap-2 lg:flex-col" role="group" aria-label="Choose a topic">
          {homeFaqGroups.map((g, i) => {
            const Ico = icons[i];
            return (
              <button key={g.name} type="button" aria-pressed={on === i} onClick={() => setOn(i)} className={`flex min-h-12 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-0 px-2 py-2 text-[14px] font-medium transition-colors lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:py-4 lg:text-[17px] ${on === i ? "bg-[#143c1f] text-[#f4f7ee]" : "bg-[#eef2e7] text-[#0b1f10] hover:bg-[#e3f4c3]"}`}>
                <Ico size={24} {...ic} />{g.name}
              </button>
            );
          })}
        </div>
        <a href="/contact/details" className="hidden items-center justify-between gap-3 rounded-2xl bg-[#e3f4c3] p-5 text-[16px] font-medium text-[#0b1f10] no-underline lg:flex">Ask us your own question<ArrowRight size={20} {...ic} /></a>
      </div>
      {homeFaqGroups.map((g, i) => (
        <div key={g.name} className={on === i ? "flex min-w-0 flex-col gap-3" : "hidden"}>
          {g.items.map(([n, short], k) => (
            <details key={n} data-faq open={k === 0} className="rounded-2xl bg-[#eef2e7] px-5 sm:px-6">
              <summary className="flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex min-w-0 flex-col items-start gap-2">
                  <span className="text-[18px] font-medium leading-snug text-[#0b1f10]">{faqs[n][0]}</span>
                  <span className="tint-tag rounded-full px-3 py-0.5 text-[13px]">{short}</span>
                </span>
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#ffffff]"><span className="pm" /></span>
              </summary>
              <p className="max-w-[68ch] pb-6 text-[16px] leading-[1.65] text-[#4a544a]">{faqs[n][1]}</p>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
