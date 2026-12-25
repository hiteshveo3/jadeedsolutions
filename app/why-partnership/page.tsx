import { FilmButton } from "@/components/films/FilmButton";
import type { Metadata } from "next";
import Link from "next/link";
import { Spot } from "@/components/site/Spot";
import { CardSection } from "@/components/cards/CardSection";
import { ApplyBand } from "@/components/site/PartnershipTerms";
import { partnershipCopy as c } from "@/lib/partnership";
import { siteConfig } from "@/lib/site";
import s from "@/components/home/v3.module.css";

export const metadata: Metadata = {
  title: "Why a partnership, not a fee",
  description: "Why Jadeed shares eligible revenue instead of charging a fixed monthly fee, what we promise, what we never promise, and who it suits.",
  alternates: { canonical: `${siteConfig.url}/why-partnership` },
};

export default function WhyPartnershipPage() {
  return (
    <div className={s.page}>
      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.heroArt}>
          <div className={s.sHead}>
            <p className={s.kicker}>Why a partnership</p>
            <h1 style={{ fontSize: "clamp(34px, 6vw, 56px)", lineHeight: 1.1 }}>We earn when you earn.</h1>
            <p className={s.lead}>{c.oneLiner}</p>
            <FilmButton film="no-promises" />
          </div>
          <Spot name="partnership" size={200} />
          </div>
          <p><Link href="/pricing" className={s.link}>Read the full terms</Link></p>
        </div>
      </section>
      <CardSection tone="sage" kicker="The problem" title="Fees before the work arrives." cards={[6, 20, 21]} />
      <CardSection kicker="What changes" title="One system, honest terms." cards={[1, 32, 26]} />
      <CardSection tone="sage" kicker="Your call" title="Own the business. We build the digital side." cards={[47, 42, 51]} />
      <ApplyBand />
    </div>
  );
}
