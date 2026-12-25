"use client";

import { useState } from "react";
import { ArrowDown2, ArrowLeft, ArrowRight } from "@/components/glyphs";
import { businesses } from "./exampleBusinesses";
import s from "./job-examples.module.css";

const initial = businesses.findIndex(business => business.key === "cleaning");

export function JobExamples() {
  const [index, setIndex] = useState(initial);
  const business = businesses[index];
  const move = (by: number) => setIndex(current => (current + by + businesses.length) % businesses.length);

  return (
    <section id="job-examples" className={s.section} aria-labelledby="job-examples-title">
      <div className={s.wrap}>
        <div className={s.header}>
          <div className={s.intro}>
            <p className={s.eyebrow}>Job examples</p>
            <h2 id="job-examples-title">What customers ask for</h2>
            <p className={s.lead}>Choose from {businesses.length} industries to see three sample enquiries.</p>
          </div>
          <div className={s.picker}>
            <select
              aria-label="Choose an industry"
              aria-controls="job-examples-list"
              value={index}
              onChange={event => setIndex(Number(event.currentTarget.value))}
            >
              {businesses.map(({ name, key }, i) => <option key={key} value={i}>{name}</option>)}
            </select>
            <ArrowDown2 size={19} />
          </div>
          <div
            className={s.arrows}
            role="group"
            aria-label="Browse industries"
            onKeyDown={event => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }}
          >
            <button type="button" aria-label="Previous industry" aria-controls="job-examples-list" onClick={() => move(-1)}>
              <ArrowLeft size={21} />
            </button>
            <button type="button" aria-label="Next industry" aria-controls="job-examples-list" onClick={() => move(1)}>
              <ArrowRight size={21} />
            </button>
          </div>
        </div>

        <p className="sr-only" role="status" aria-atomic="true">
          {business.name}. {business.jobs.map(([, label]) => label).join(", ")}.
        </p>
        <ul id="job-examples-list" className={s.jobs} aria-label={business.name + " enquiries"}>
          {business.jobs.map(([file, label, question]) => (
            <li key={file}>
              {/* Keep the source PNG and reserve its space before lazy loading. */}
              <div className={s.picture}>
                <img src={`/illustrations/industries-png/${business.key}/${file}.png`} alt=""
                  width={1280} height={851} loading="lazy" decoding="async" />
              </div>
              <div>
                <h3>{label}</h3>
                <p>{question}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
