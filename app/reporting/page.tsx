import { FilmButton } from "@/components/films/FilmButton";
import type { Metadata } from "next";
import { ArtGrid } from "@/components/site/ArtGrid";
import { dashboardArt } from "@/lib/art-placements";
import Link from "next/link";
import { CardSection } from "@/components/cards/CardSection";
import { ApplyBand } from "@/components/site/PartnershipTerms";
import { siteConfig } from "@/lib/site";
import s from "@/components/home/v3.module.css";

export const metadata: Metadata = {
  title: "How reporting works",
  description: "What partners see each month: enquiries, sources, bookings, the monthly statement and the quarterly review. Every figure on this page is an example.",
  alternates: { canonical: `${siteConfig.url}/reporting` },
};

export default function ReportingPage() {
  return (
    <div className={s.page}>
      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.sHead}>
            <p className={s.kicker}>Reporting</p>
            <h1 style={{ fontSize: "clamp(34px, 6vw, 56px)", lineHeight: 1.1 }}>See what brings the work, every month.</h1>
            <p className={s.lead}>A shared dashboard, a monthly statement and a review every quarter. The charts below show the kind of picture you get. All figures here are examples, not results.</p>
            <FilmButton film="reporting" />
          </div>
          <p><Link href="/how-it-works" className={s.link}>How the partnership works</Link></p>
        </div>
      </section>
      {/* brief F15: the four things a partner checks come first (sources, booked jobs, eligible revenue, the
          statement); the other example charts wait under "More examples". No card reopens this page. */}
      <CardSection tone="sage" kicker="Where work comes from" title="Sources and the path to a booking." cards={[55, 57, 61, 64, 65, 56]} here="/reporting" />
      <CardSection kicker="The split" title="Eligible revenue, and what you keep." cards={[68, 71]} here="/reporting" />
      <CardSection tone="sage" kicker="Your month" title="The statement and the alerts." cards={[29, 13, 28, 22, 11, 30]} here="/reporting" />
      <section className={s.section} style={{ paddingBlock: 0 }}>
        <div className={`${s.wrap} ${s.faq}`}>
          <details data-faq>
            <summary>More example charts: trends, targets and the year<i aria-hidden="true" /></summary>
            <CardSection kicker="Trends" title="How things move over time." cards={[52, 53, 54, 60, 62, 67]} here="/reporting" />
            <CardSection kicker="Targets and the year" title="Progress against the plan." cards={[58, 59, 70, 63, 66, 69]} here="/reporting" />
          </details>
        </div>
      </section>
      <ArtGrid set={dashboardArt} />
      <ApplyBand />
    </div>
  );
}
