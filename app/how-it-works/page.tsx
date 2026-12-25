import { FilmButton } from "@/components/films/FilmButton";
import { CardSection } from "@/components/cards/CardSection";
import { ArtGrid } from "@/components/site/ArtGrid";
import { IllustratedExamples } from "@/components/site/IllustratedExamples";
import { jobJourneyArt, partnershipYearArt } from "@/lib/art-placements";
import type { Metadata } from "next";
import { ApplyBand, Questions, Rates } from "@/components/site/PartnershipTerms";
import { partnershipCopy as c } from "@/lib/partnership";
import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { Spot } from "@/components/site/Spot";
import s from "@/components/home/v3.module.css";

export const metadata: Metadata = {
  title: "How the Growth Partnership works",
  description: "Apply, get a written assessment, agree the terms, then we build and run your website, SEO, social media, software and reporting, reviewed every quarter.",
  alternates: { canonical: `${siteConfig.url}/how-it-works` },
};

const steps: [string, string, string][] = [
  ["Apply", "enquiry-received", "Tell us about your service, your area and where you want to go. You can apply before your business exists."],
  ["Written assessment", "free-audit", "Selected applicants get a short written review in about five working days."],
  ["Agreement", "signature", "Rate, scope, third-party costs and reporting are agreed in writing before any work starts."],
  ["Build", "website-design", "Website, tracking, profiles and the systems your business needs, built to work together."],
  ["Run and grow", "business-growth", "SEO, social media and agreed channels, with enquiries, bookings and revenue recorded openly."],
  ["Quarterly review", "monthly-report", "Every three months we look at the numbers together and decide what changes."],
];

export default function HowItWorksPage() {
  return (
    <div className={s.page}>
      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.sHead}>
            <p className={s.kicker}>How it works</p>
            <h1 style={{ fontSize: "clamp(34px, 6vw, 56px)", lineHeight: 1.1 }}>We build and run the systems. You deliver the service.</h1>
            <p className={s.lead}>{c.oneLiner}</p>
            <FilmButton film="how-it-works" />
          </div>
          <ol id="steps" className={s.artSteps} style={{ scrollMarginTop: 96 }}>
            {steps.map(([t, art, d], i) => (
              <li key={t}>
                <Spot name={art} size={96} />
                <div><span className={s.num}>Step {i + 1}</span><b>{t}</b><p>{d}</p></div>
              </li>
            ))}
          </ol>
          <Rates />
          <p><Link href="/pricing" className={s.link}>Read the full terms</Link></p>
        </div>
      </section>
      <ArtGrid set={partnershipYearArt} tone="sage" />
      <IllustratedExamples story="joinery" />
      <ArtGrid set={jobJourneyArt} />
      {/* brief F15: "See the plan" / "See the first month" go to the steps above; the rest apply */}
      <CardSection tone="sage" kicker="Your first year" title="What happens, step by step." cards={[5, { n: 45, href: "#steps" }, { n: 17, href: "#steps" }, { n: 18, href: "/apply?service=partnership" }, { n: 12, href: "/apply?service=partnership" }, 35]} here="/how-it-works" />
      <Questions title="Questions owners ask" items={[
        ["How do you know which customers came from you?", c.tracking],
        ["How much work is the reporting?", c.statement],
        ["What do you ask from us?", c.trust],
        ["Do you guarantee results?", c.noPromise],
      ]} />
      <ApplyBand />
    </div>
  );
}
