/* Homepage hero (8 Dec 2026, owner-selected reference layout).
   Two columns: copy on the left; on the right one large photograph on a pale-green rounded
   rectangle with ONE booking notification across its lower-left edge. No other cards or
   illustrations. Container matches the global header (1240px). */
import { ArrowRight } from "@/components/glyphs";
import s from "../v3.module.css";
import v from "./hero.module.css";

export function Hero() {
  return (
    <section className={v.hero} aria-labelledby="h-hero">
      <div className={v.container}>
        <div className={v.grid}>
          <div className={v.copy}>
            <p className={v.kicker}>Business growth &amp; technology partner</p>
            <h1 id="h-hero" className={v.h1}><span>We build the systems.</span> <span>You build the business.</span></h1>
            <p className={v.lead}>Websites, marketing, software and AI, working together to help you start, run and grow your service business.</p>
            <div className={v.actions}>
              <a href="#apply" className={`${s.btn} ${v.primary}`}>Apply for a Growth Partnership</a>
              <a href="#work" className={v.more}>See our work<ArrowRight size={18} variant="Linear" color="currentColor" aria-hidden="true" /></a>
            </div>
            <div className={v.deal}>
              <p className={v.dealTitle}>No setup fee. No monthly retainer.</p>
              <p className={v.dealText}>We are paid a share of the eligible revenue we help bring in, agreed in writing.</p>
            </div>
          </div>

          {/* Authentic lifestyle photograph generated for the Jadeed Solutions hero. */}
          <figure className={v.visual}>
            <div className={v.panel}>
              <img
                className={v.photo}
                src="/images/jadeed-solutions-hero-lifestyle.png"
                sizes="(min-width: 1000px) 560px, (min-width: 720px) 640px, calc(100vw - 40px)"
                width={1440}
                height={1080}
                alt="Small-business owner working with technology in a refined modern workspace"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
