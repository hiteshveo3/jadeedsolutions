"use client";

import { CloseCircle, Add, Calendar1 } from "@/components/glyphs";
import { useEffect, useRef, useState } from "react";
import { examples, guideFor } from "./industryExamples";
import { industryIds, type IndustryId } from "./industrySearch";
import { exampleApplicationHref } from "@/components/apply/entry";
import { ic, kicker, pillPrimary, TextLink, wrap } from "./ui";
import s from "./industries.module.css";

function Miniature({ industry }: { industry: IndustryId }) {
  return (
    <img src={`/illustrations/industry-examples/${industry}.webp`} alt=""
      loading="lazy" decoding="async" width="640" height="426" />
  );
}

function JobExample({ industry, close }: { industry: IndustryId; close: () => void }) {
  const job = examples[industry];
  const guide = guideFor(industry);
  return (
    <article className={s.example}>
      <div className={s.still}><Miniature industry={industry} /></div>
      <div className={s.story}>
        <p className={kicker}>Example · {job.name}</p>
        <h3 id="industry-request" className="text-[24px] leading-[1.2] sm:text-[28px]">
          “{job.request}”
        </h3>
        <p className="mt-3 text-[16px] leading-[1.5] text-[#4a544a]">{job.reply}</p>
        <p className={s.next}><Calendar1 size={19} {...ic} />{job.next}</p>
        <div className={s.actions}>
          <a href={exampleApplicationHref(industry)} rel="noreferrer"
            className={pillPrimary} onClick={close}>Apply for a partnership</a>
          <TextLink {...guide} className="text-[15px]" />
        </div>
      </div>
    </article>
  );
}

export function AfsIndustries() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<IndustryId | null>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return (
    <section id="industries" className={`${s.section} scroll-mt-24`} aria-labelledby="h-ind">
      <div className={wrap}>
        <div className={s.head}>
          <p className={kicker}>Industries and areas</p>
          <h2 id="h-ind" className="text-[30px] leading-[1.15] sm:text-[36px] lg:text-[40px]">
            Built for businesses where{" "}<span className="text-[#2e7d3c]">every job counts.</span>
          </h2>
          <p className="mt-2 text-[16px] leading-[1.5] text-[#4a544a] sm:text-[17px]">Choose your industry to see how a customer could book you. We work remotely in the UK, US, Canada and UAE.</p>
        </div>

        <ul className={s.gallery}>
          {industryIds.map(id => (
            <li key={id}>
              <button id={`ind-${id}`} type="button" className={s.card} aria-haspopup="dialog" onClick={() => setOpen(id)}>
                <span className={s.picture}><Miniature industry={id} /></span>
                <span className={s.label}>{examples[id].name}<Add size={22} {...ic} /></span>
              </button>
            </li>
          ))}
        </ul>

        <div className={s.footer}>
          <p>Another trade? <a href="/apply?from=home&service=partnership" rel="noreferrer">Tell us what you do</a></p>
          <div className="flex flex-wrap items-center gap-x-5">
            <a href="/industries#job-examples" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#2e7d3c]">Browse job examples</a>
            <TextLink href="/industries" label="All industries" />
          </div>
        </div>

        <dialog ref={dialog} className={s.dialog} aria-labelledby="industry-request"
          onClose={() => setOpen(null)}
          onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
          <button type="button" aria-label="Close example" className={s.dismiss} onClick={() => dialog.current?.close()}>
            <CloseCircle size={26} {...ic} />
          </button>
          {open && <JobExample industry={open} close={() => dialog.current?.close()} />}
        </dialog>
      </div>
    </section>
  );
}
