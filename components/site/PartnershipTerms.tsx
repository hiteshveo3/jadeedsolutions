import Link from "next/link";
import { ApplyForm } from "@/components/home/ApplyForm";
import { partnership as p, partnershipCopy as c } from "@/lib/partnership";
import s from "@/components/home/v3.module.css";

/* The partnership model, shared by /pricing and /how-it-works. Terms come from lib/partnership.ts. */
export function Rates() {
  return (
    <div className={s.rates}>
      <div className={s.rate}>
        <p className={s.rateFor}>Small and new businesses</p>
        <p className={s.rateNum}>Up to {p.feePercent}%</p>
        <p className={s.rateOf}>of eligible collected revenue</p>
      </div>
      <div className={s.rate}>
        <p className={s.rateFor}>Larger, established businesses</p>
        <p className={s.rateNum}>{p.largeFeePercent}%</p>
        <p className={s.rateOf}>of eligible collected revenue</p>
      </div>
    </div>
  );
}

export function Questions({ title, items }: { title: string; items: ([string, string] | [string, string, string])[] }) {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <section className={s.section} aria-label={title}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className={`${s.wrap} ${s.narrow}`}>
        <div className={s.sHead}><h2>{title}</h2></div>
        <div className={s.faq}>
          {items.map(([q, a, id]) => (
            <details key={q} id={id ? `faq-${id}` : undefined} data-faq style={id ? { scrollMarginTop: 96 } : undefined}><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Terms band with the one site form inline (contact-flow decision B, 20 Dec 2026). */
export function ApplyBand() {
  return (
    <section id="apply" className={`${s.section} ${s.sage}`} aria-labelledby="h-band-apply">
      <div className={s.wrap}>
        <div className={s.apply}>
          <div>
            <img src="/illustrations/booking-story/plane.png" width={1254} height={1254} alt="" loading="lazy"
              decoding="async" className="mb-3 block h-20 w-20" />
            <p className={s.kicker}>Apply</p>
            <h2 id="h-band-apply">Tell us about your business.</h2>
            <p className={s.lead}>{c.longTerm}</p>
            <p className={s.small} style={{ marginTop: 14 }}>{c.noPromise}</p>
            <p><Link href="/portfolio" className={s.link}>See our work first</Link></p>
          </div>
          <ApplyForm placement="band" />
        </div>
      </div>
    </section>
  );
}
