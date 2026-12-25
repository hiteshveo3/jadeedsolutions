"use client";
/* Reviews on the homepage (22 Dec 2026). Topics first, then one owner at a time: the key words of the quote are the
   headline, the rest of the same sentence sits around them, and the proof is the picture. The public ratings have
   their own light strip. All four quotes stay in the HTML, in the wording and order of Reviews.tsx. */
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ArrowRight, ExportSquare, TickCircle } from "@/components/glyphs";
import { trustpilotAggregate } from "@/lib/reviews";
import { siteConfig } from "@/lib/site";
import { quotes, ratings } from "./Reviews";
import { ic, wrap } from "./ui";
import s from "./reviews-stage.module.css";

const topics = [["Price", "Alpha Movers"], ["SEO", "Just Shine"], ["Website", "Ather Javed"], ["Teamwork", "Kamboh Tech"]];
/* What stands behind each quote: our case study with the Search Console record, or the platform it was posted on.
   Totals and dates are the ones in lib/case-studies.ts. The bars are clicks per week, read off the published
   Search Console screenshots (public/case-studies); their sums are within one click of Google's totals. */
type Proof = { logo?: string; big?: string; label?: string; ticks?: string[]; link: string; href: string; weeks?: number[]; from?: string; to?: string };
const proof: Proof[] = [
  { logo: "/clients/alpha-movers.webp", big: "986", label: "clicks from Google", weeks: [64, 53, 83, 82, 73, 75, 79, 99, 103, 81, 53, 74, 68], from: "7 Sep", to: "4 Dec 2026", link: "See the case study", href: "/case-studies/alpha-movers" },
  { logo: "/clients/just-shine-144.webp", big: "370", label: "clicks from Google", weeks: [3, 9, 6, 5, 5, 11, 15, 28, 48, 38, 58, 69, 76], from: "July", to: "4 Oct 2026", link: "See the case study", href: "/case-studies/just-shine" },
  { link: "Read on Trustpilot", href: trustpilotAggregate.url },
  { ticks: ["Technical expertise", "Creativity", "Responsiveness"], link: "Read on Clutch", href: siteConfig.clutchUrl },
];
function Stars({ value, size }: { value: number; size: number }) {
  return (
    <span className={s.stars} role="img" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((n) => <svg key={n} width={size} height={size} viewBox="0 0 24 24" data-on={n < Math.round(value) || undefined} aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" /></svg>)}
    </span>
  );
}
/* keeps "for us." and "Abu Dhabi" together at a line end */
const tie = (t: string) => t.replace("for us", "for\u00a0us").replace("Abu Dhabi", "Abu\u00a0Dhabi");

export function ReviewsStage() {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const from = useRef<[number, number]>([0, 0]);
  const last = quotes.length - 1;

  const key = (e: KeyboardEvent) => {
    const to = { ArrowRight: on === last ? 0 : on + 1, ArrowLeft: on === 0 ? last : on - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setOn(to);
    tabs.current[to]?.focus();
  };
  const swipe = (e: TouchEvent) => {
    const x = e.changedTouches[0].clientX - from.current[0], y = e.changedTouches[0].clientY - from.current[1];
    if (Math.abs(x) > 44 && Math.abs(x) > 1.6 * Math.abs(y)) setOn((n) => Math.min(last, Math.max(0, n + (x < 0 ? 1 : -1))));
  };

  return (
    <section id="reviews" className={s.stage} aria-labelledby="h-reviews">
      <div className={`${wrap} ${s.in}`}>
        <h2 id="h-reviews">What owners say after working with us.</h2>
        <div className={s.tabs} role="tablist" aria-label="What each owner talks about" onKeyDown={key}>
          {topics.map(([topic, who], i) => (
            <button key={topic} ref={(el) => { tabs.current[i] = el; }} id={`review-tab-${i}`} type="button" role="tab" aria-selected={i === on} aria-controls={`review-${i}`} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}>
              <b>{topic}</b><span>{who}</span>
            </button>
          ))}
          <i style={{ translate: `${on * 100}% 0` }} aria-hidden="true" />
        </div>
        <div className={s.stack} onTouchStart={(e) => { from.current = [e.touches[0].clientX, e.touches[0].clientY]; }} onTouchEnd={swipe}>
          {quotes.map((q, i) => { const p = proof[i]; return (
            <figure key={q.by} id={`review-${i}`} role="tabpanel" aria-labelledby={`review-tab-${i}`} data-at={i === on ? "on" : i < on ? "before" : "after"}>
              <div className={s.said}>
                <blockquote cite={p.href.startsWith("/") ? siteConfig.url + p.href : p.href}><span>{tie(q.text[0])}</span><mark>{q.text[1]}</mark><span>{tie(q.text[2])}</span></blockquote>
                <figcaption>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.logo ? <img src={p.logo} width={52} height={52} alt="" /> : q.Logo && <q.Logo className={s.face} />}
                  <span><b>{q.by}</b>{q.where}{q.note && <small>{q.note}</small>}</span>
                </figcaption>
              </div>
              <a className={s.proof} href={p.href} {...(p.weeks ? {} : { target: "_blank", rel: "noopener" })}>
                {p.big && <span className={s.big}><b>{p.big}</b>{p.label}</span>}
                {p.weeks
                  ? <span className={s.chart} role="img" aria-label={`Clicks per week, ${p.from} to ${p.to}`}><span>{p.weeks.map((v, n) => <i key={n} style={{ height: `${Math.max(3, (v / Math.max(...p.weeks!)) * 100)}%` }} />)}</span><small>{p.from}</small><small>{p.to}</small></span>
                  : p.ticks
                    ? <span className={s.ticks}>{p.ticks.map((t) => <span key={t}><TickCircle size={22} {...ic} />{t}</span>)}</span>
                    : <span className={s.site} aria-hidden="true"><em><i /><i /><i /></em><b>Your website</b><i /><i /><u>As you asked</u></span>}
                <span className={s.go}>{p.link}{p.weeks ? <ArrowRight size={18} {...ic} /> : <ExportSquare size={18} {...ic} />}</span>
              </a>
            </figure>
          ); })}
        </div>
      </div>
      <div className={s.strip}>
        <div className={wrap}>
          <ul className={s.ratings} aria-label="Read more reviews">
            {ratings.map(({ name, Logo, score, detail, href }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener">
                  <Logo className={s.mark} />
                  {score && <b className={s.score}>{score}</b>}
                  <span>{score ? <Stars value={Number(score)} size={16} /> : <b>{name}</b>}<small>{score ? <>{name}<i>, </i><em>{detail.replace("from ", "")}</em></> : detail}</small></span>
                  {!score && <ExportSquare size={18} {...ic} />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
