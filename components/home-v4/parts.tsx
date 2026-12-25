/* New v4 sections (19 Dec 2026): strip, promise tiles, guides, closing panel.
   Copy follows reports/homepage-v4/STEP-4-CONTENT-DRAFT.md. Proposed, awaiting approval. */
import { ArrowRight, Calendar1 as Calendar, Chart2, DocumentText, PercentageCircle, ShieldTick } from "@/components/glyphs";
import s from "@/components/home/v3.module.css";
import e from "./home-v4.module.css";

const ic = { size: 22, variant: "Linear" as const, color: "currentColor", "aria-hidden": true };

export function Strip() {
  return (
    <div className={s.wrap}>
      <ul className={e.strip} aria-label="The model in three points">
        <li><span className={e.icon}><PercentageCircle {...ic} /></span><div><b>Up to 10%, or 5% for larger firms</b><span>of eligible collected revenue</span></div></li>
        <li><span className={e.icon}><DocumentText {...ic} /></span><div><b>No setup fee, no monthly fee</b><span>terms agreed in writing first</span></div></li>
        <li><span className={e.icon}><Calendar {...ic} /></span><div><b>12 months</b><span>reviewed every quarter</span></div></li>
      </ul>
    </div>
  );
}

export function PromiseTiles() {
  return (
    <section className={s.section} aria-labelledby="h-promise">
      <div className={s.wrap}>
        <div className={s.sHead}>
          <p className={s.kicker}>What every partnership comes with</p>
          <h2 id="h-promise">Three promises we can keep.</h2>
        </div>
        <div className={e.tiles}>
          <div className={e.tile}><span className={e.icon}><DocumentText {...ic} /></span><h3>Terms in writing first</h3><p>The rate and what counts as eligible revenue are agreed before any work starts.</p></div>
          <div className={e.tile}><span className={e.icon}><Chart2 {...ic} /></span><h3>One shared dashboard</h3><p>Enquiries, bookings and revenue by source, visible to both sides. Reported by the 7th, settled by the 14th.</p></div>
          <div className={e.tile}><span className={e.icon}><ShieldTick {...ic} /></span><h3>No guarantees we cannot keep</h3><p>We commit to the agreed work, open reporting and quarterly reviews, not to rankings or revenue.</p></div>
        </div>
      </div>
    </section>
  );
}

const guides: [string, string][] = [
  ["Website, SEO, app, or Growth Partnership? How to choose", "/guides/website-seo-app-or-10-percent"],
  ["How cleaning companies get more bookings online", "/guides/how-cleaning-companies-get-more-bookings"],
  ["How plumbers get more jobs online, without wasting ad spend", "/guides/how-plumbers-get-more-jobs-online"],
];

export function Guides() {
  return (
    <section className={s.section} aria-labelledby="h-guides">
      <div className={s.wrap}>
        <div className={s.sHead}>
          <p className={s.kicker}>Guides</p>
          <h2 id="h-guides">Advice for owners, no sales pitch.</h2>
        </div>
        <div className={e.guides}>
          {guides.map(([t, href]) => (
            <a key={href} href={href}>{t}<ArrowRight size={18} variant="Linear" color="currentColor" aria-hidden="true" /></a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingPanel() {
  return (
    <section className={s.section} aria-labelledby="h-close">
      <div className={s.wrap}>
        <div className={e.close}>
          <h2 id="h-close">Know the terms before you commit.</h2>
          <p>Tell us about your business. We read every application and reply if there is a fit. No call to book, no obligation.</p>
          <a className={s.btn} href="#apply">Apply for a Growth Partnership</a>
        </div>
      </div>
    </section>
  );
}
