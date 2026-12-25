"use client";
/* English guide transcript (owner's brief, 22 Dec 2026): six rows that open, one per step of the film, from guide.ts.
   The title opens its row; the timestamp plays the film from that moment (GuideFilm listens for "guide:watch").
   A closed row is only clipped from view, not hidden, so a screen reader can always read the full transcript. */
import { useState } from "react";
import { ArrowDown2, PlayCircle } from "iconsax-react";
import { clock, steps } from "./guide";
import s from "./approach.module.css";

const ic = { variant: "Linear" as const, color: "currentColor", "aria-hidden": true };

export function GuideTranscript() {
  const [open, setOpen] = useState<number[]>([0]);
  const all = open.length === steps.length;
  const toggle = (i: number) => setOpen((now) => (now.includes(i) ? now.filter((x) => x !== i) : [...now, i]));

  return (
    <div className={s.transcript}>
      <div>
        <h2 id="english-title" className={s.h2}>English guide <span className={s.accent}>transcript</span></h2>
        <p className={s.note}>The guide is spoken in Urdu. These are its English captions, in six steps. Press a time to watch that part.</p>
        <button type="button" className={s.allRows} onClick={() => setOpen(all ? [] : steps.map((_, i) => i))}>{all ? "Collapse all" : "Expand all"}</button>
      </div>
      <ol className={s.rows}>
        {steps.map((x, i) => {
          const on = open.includes(i);
          return (
            <li key={x.tab} data-open={on || undefined}>
              <div className={s.rowHead}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`guide-row-${i + 1}`} onClick={() => toggle(i)}>
                    <span className={s.rowNum}><span className={s.sr}>Step </span>{i + 1}</span>
                    <span>{x.title}</span>
                  </button>
                </h3>
                <button type="button" className={s.time} aria-label={`Watch step ${i + 1}, ${x.title.toLowerCase()}, from ${clock(x.from)}`}
                  onClick={() => window.dispatchEvent(new CustomEvent("guide:watch", { detail: x.from }))}>
                  <PlayCircle size={20} {...ic} />{clock(x.from)}
                </button>
                <ArrowDown2 size={20} {...ic} className={s.chevron} />
              </div>
              <div id={`guide-row-${i + 1}`} className={s.rowBody}>
                <div><p>{x.said.map(([, line]) => line).join(" ")}</p></div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
