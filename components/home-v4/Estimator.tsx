"use client";
/* Earnings estimator (wireframe, 19 Dec 2026). Illustration only: the owner's own numbers in,
   arithmetic out. It never forecasts. Rate shown as "up to 10%" (small/new) or 5% (large),
   as approved on the register; the £ threshold between them is still open. */
import { useId, useState } from "react";
import s from "@/components/home/v3.module.css";
import e from "./home-v4.module.css";

const gbp = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

export function Estimator() {
  const jobId = useId();
  const countId = useId();
  const [job, setJob] = useState(6000);
  const [count, setCount] = useState(4);
  const [rate, setRate] = useState<10 | 5>(10);
  const revenue = job * count;
  const share = (revenue * rate) / 100;
  return (
    <section id="estimator" className={s.section} aria-labelledby="h-est">
      <div className={s.wrap}>
        <div className={s.sHead}>
          <p className={s.kicker}>Try the model</p>
          <h2 id="h-est">See how a share works on your own numbers.</h2>
          <p className={s.lead}>Move the sliders. This is arithmetic, not a forecast: we cannot promise how many jobs we bring in.</p>
        </div>
        <div className={e.est}>
          <div className={e.controls}>
            <label htmlFor={jobId}>Average job value <output>{gbp(job)}</output></label>
            <input id={jobId} type="range" min={500} max={30000} step={500} value={job} onChange={(ev) => setJob(+ev.target.value)} />
            <label htmlFor={countId}>Jobs per month from customers we bring <output>{count}</output></label>
            <input id={countId} type="range" min={1} max={20} step={1} value={count} onChange={(ev) => setCount(+ev.target.value)} />
            <fieldset className={e.rates}>
              <legend>Our share</legend>
              <label><input type="radio" name="rate" checked={rate === 10} onChange={() => setRate(10)} /> Up to 10% (small or new)</label>
              <label><input type="radio" name="rate" checked={rate === 5} onChange={() => setRate(5)} /> 5% (larger, established)</label>
            </fieldset>
          </div>
          <dl className={e.result} aria-live="polite">
            <div><dt>Collected revenue per month</dt><dd>{gbp(revenue)}</dd></div>
            <div><dt>Our share ({rate}%)</dt><dd>{gbp(share)}</dd></div>
            <div className={e.keep}><dt>Stays with you, before your costs</dt><dd>{gbp(revenue - share)}</dd></div>
          </dl>
        </div>
        <p className={s.small}>Illustration only. Eligible revenue excludes VAT, refunds, cancelled jobs and your existing customers. Your materials, wages and other costs come out of what stays with you. The exact rate is agreed in writing before we start. <span className={s.tag}>Wording awaiting approval</span></p>
      </div>
    </section>
  );
}
