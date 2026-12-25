import { FilmButton } from "@/components/films/FilmButton";
import { CardSection } from "@/components/cards/CardSection";
import { ArtGrid } from "@/components/site/ArtGrid";
import { termsArt } from "@/lib/art-placements";
import Link from "next/link";
import { Spot } from "@/components/site/Spot";
import { ApplyBand, Questions, Rates } from "@/components/site/PartnershipTerms";
import { OpenFaqOnHash } from "@/components/site/OpenFaqOnHash";
import { pricingFaqs } from "@/lib/pricing-faqs";
import { partnership as p, partnershipCopy as c, partnershipTerms } from "@/lib/partnership";
import s from "@/components/home/v3.module.css";

export default function PricingPage() {
  return (
    <div className={s.page}>
      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.heroArt}>
          <div className={s.sHead}>
            <p className={s.kicker}>Pricing</p>
            <h1 style={{ fontSize: "clamp(34px, 6vw, 56px)", lineHeight: 1.1 }}>One partnership model. A share of what it earns.</h1>
            {/* Phones: the rates come straight after the heading, before the film and drawing. */}
            <p className="mt-3 text-[18px] font-medium leading-[1.4] md:hidden" data-rates-line>
              Up to {p.feePercent}% of eligible collected revenue for small and new businesses; {p.largeFeePercent}% for larger, established ones. Agreed in writing before work starts.
            </p>
            <p className={s.lead}>{c.oneLiner} {c.upfront}</p>
            <FilmButton film="pricing" />
          </div>
          <Spot name="revenue-share" size={200} />
          </div>
          <Rates />
          <p className={s.small} style={{ marginTop: 14 }}>The share is taken from collected revenue, before your own costs. It is revenue, not profit.</p>
        </div>
      </section>
      <section className={`${s.section} ${s.sage}`}>
        <div className={`${s.wrap} ${s.narrow}`}>
          <div className={s.sHead}><h2>The terms in plain words</h2></div>
          <ul style={{ display: "grid", gap: 14, listStyle: "disc", paddingLeft: 20 }}>
            {partnershipTerms.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p><Link href="/profit-share-handbook" className={s.link}>Read the full partnership handbook</Link></p>
        </div>
      </section>
      <ArtGrid set={termsArt} />
      {/* The one question list (lib/pricing-faqs.ts): the same questions search and Jadeed AI use (brief F11). */}
      <Questions title="Pricing questions" items={pricingFaqs.map((f) => [f.q, f.a, f.id] as [string, string, string])} />
      <OpenFaqOnHash />
      <CardSection tone="sage" kicker="The numbers" title="See the terms at a glance." cards={[2, 36, { n: 48, href: "/profit-share-handbook" }, { n: 46, href: "/compare" }]} />
      <ApplyBand />
    </div>
  );
}
