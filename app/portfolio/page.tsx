import { CardSection } from "@/components/cards/CardSection";
import { CampaignExamples } from "@/components/site/CampaignExamples";
import { Work } from "@/components/home/work/Work";
import type { Metadata } from "next";
import Image from "next/image";
import { HugeiconsIcon, QuoteIcon, ArrowRightIcon } from "@/components/icons";
import { TrustpilotLogo, ClutchLogo, FacebookLogo } from "@/components/BrandLogos";
import { publishedCaseStudies } from "@/lib/case-studies";
import { siteConfig } from "@/lib/site";
import {
  ButtonLink,
  CheckList,
  Eyebrow,
  FactRows,
  PageHero,
  Section,
  SectionHeader,
  StatRow,
} from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Case Studies & Client Results",
  description:
    "Real projects with their Search Console data: Alpha Movers, AFS Removals and more, plus public reviews on Trustpilot and Clutch.",
  alternates: { canonical: `${siteConfig.url}/portfolio` },
};

const headlines: Record<string, string> = {
  "just-shine": "370 Google clicks for an Abu Dhabi cleaning business in three months.",
  "alpha-movers": "986 Google clicks for a London removals firm in three months.",
};

const reviews = [
  { quote: "Their SEO work is excellent and helped bring my business to the first page despite strong competition in Abu Dhabi.", author: "Just Shine Cleaning Services", source: "Trustpilot", kind: "The client's own words, in a public review", logo: "/clients/just-shine.png", initials: "JS" },
  { quote: "They developed my website exactly how I wanted. Their technical skills are strong, and the way they handle UI/UX is outstanding.", author: "Ather Javed", source: "Trustpilot", kind: "Shortened excerpt of a public review", logo: null, initials: "AJ" },
  { quote: "The team managed the project professionally and efficiently. Their technical expertise, creativity and responsiveness stood out.", author: "CEO, Kamboh Tech Solutions", source: "Clutch", kind: "Review summary, not a direct quote", logo: null, initials: "KT" },
] as const;

const platforms = [
  { name: "Trustpilot", logo: TrustpilotLogo, score: "4.0", detail: "3 public reviews", href: siteConfig.trustpilotUrl },
  { name: "Clutch", logo: ClutchLogo, score: "5.0", detail: "1 verified B2B review", href: siteConfig.clutchUrl },
  { name: "Facebook", logo: FacebookLogo, score: "", detail: "Recommendations on our page", href: siteConfig.facebookReviewsUrl },
] as const;

export default function PortfolioPage() {
  const studies = publishedCaseStudies();

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={<>Real results,<span className="block text-[#0b1f10]">with the receipts.</span></>}
        lead="We only publish numbers we can back up with Search Console exports, booking records or public reviews. Here's the proof so far."
        actions={
          <>
            <ButtonLink href="/contact">Apply for partnership</ButtonLink>
            <ButtonLink href="/case-studies/alpha-movers" variant="outlineLight">Read the Alpha Movers study</ButtonLink>
          </>
        }
        aside={
          <FactRows
            title="Verified so far"
            rows={[
              { label: "Google clicks · Alpha Movers", value: "986 in 3 months" },
              { label: "Search impressions", value: "215K" },
              { label: "Average position", value: "15.4" },
              { label: "Public reviews", value: "Trustpilot · Clutch" },
            ]}
          />
        }
      />

      {studies.map((study, index) => {
        const chart = study.images.find((image) => image.src.includes("gsc-3-months-dec-2026") || image.src.includes("just-shine/gsc-3-months-oct-2026"));
        return (
          <Section key={study.id} tone={index % 2 === 0 ? "deep" : "green"} labelledBy={`study-${study.id}`}>
            <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  {study.id === "alpha-movers" && (
                    <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.08] text-sm font-semibold tracking-[.02em] text-[#0b1f10]">AM</span>
                  )}
                  <div className="mr-2">
                    <div className="font-semibold leading-5">{study.client}</div>
                    <div className="text-sm leading-5 text-white/65">{study.location}</div>
                  </div>
                  <span className="inline-flex rounded-full tint-tag px-3 py-1 text-[11px] font-semibold">Verified case study</span>
                </div>
                <h2 id={`study-${study.id}`} className="mt-7 font-sans text-[32px] font-semibold leading-[1.05] tracking-[-.045em] [text-wrap:balance] sm:text-5xl">
                  {headlines[study.id] ?? study.client}
                </h2>
                <p className="mt-5 leading-7 text-white/75">{study.summary}</p>
                <p className="mt-4 text-sm text-white/60">Engagement model: {study.engagementModel}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={`/case-studies/${study.id}`} variant="white">View the full case study</ButtonLink>
                  <a href={study.website} target="_blank" rel="noopener noreferrer" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white/[0.08] px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                    Visit {study.client} <HugeiconsIcon icon={ArrowRightIcon} size={16} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
              <div className="space-y-10">
                <StatRow tone="deep" columns={2} items={study.metrics.slice(0, 4)} />
                <CheckList tone="deep" items={study.highlights} />
              </div>
            </div>
            {chart && (
              <figure className="mt-12 md:mt-16">
                <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                  <span className="font-semibold">{chart.caption}</span>
                  <span className="text-white/60">Google Search Console · Web search</span>
                </figcaption>
                <Image src={chart.src} alt={chart.alt} width={1902} height={865} sizes="(min-width: 1200px) 1100px, 100vw" className="h-auto w-full md:rounded-2xl" />
              </figure>
            )}
          </Section>
        );
      })}

      {/* AFS Removals evidence (brief F05): the daily Search Console export and the live system, shown with permission (owner, 8 Dec 2026). */}
      <div id="afs-removals" className="scroll-mt-24"><Work /></div>

      <Section tone="cream" labelledBy="clients-heading">
        <SectionHeader id="clients-heading" eyebrow="Clients" title="Real clients only" lead="No “as seen on” logos — just businesses we work with." />
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {[["", "Alpha Movers", "Removals · London"], ["/clients/just-shine.png", "Just Shine", "Cleaning · Abu Dhabi"]].map(([logo, name, meta]) => (
            <div key={name} className="rounded-[16px] border border-white/[0.08] bg-white/[0.06] p-6">
              {logo ? <Image src={logo} alt="" width={44} height={44} className="h-11 w-11 rounded-xl" /> : <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.08] text-sm font-semibold tracking-[.02em] text-[#0b1f10]">AM</span>}
              <p className="mt-4 font-semibold">{name}</p>
              <p className="mt-1 text-sm text-white/65">{meta}</p>
            </div>
          ))}
          <a href="/contact" className="group card-lift surface rounded-[16px] p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.08] text-2xl text-[#0b1f10]">+</span>
            <p className="mt-4 font-semibold">Your business?</p>
            <p className="mt-1 text-sm text-white/65">One partner per area — check yours →</p>
          </a>
        </div>
      </Section>

      <div id="reviews" className="scroll-mt-24" />
      <Section tone="cream" labelledBy="reviews-heading">
        <SectionHeader id="reviews-heading" eyebrow="Independent proof" title="What clients say in public" lead="Each one comes from a public review. Follow the platform link to read it in full." />
        <div className="mt-10 grid border-t border-white/[0.08] md:mt-14 lg:grid-cols-3 lg:gap-x-10">
          {reviews.map((review) => (
            <figure key={review.author} className="flex flex-col border-b border-white/[0.08] py-8 lg:py-10">
              <HugeiconsIcon icon={QuoteIcon} size={28} className="text-[#0b1f10]" />
              <blockquote className="mt-5 flex-1 text-lg leading-7 tracking-[-.015em]">{review.kind.startsWith("Review summary") ? review.quote : `“${review.quote}”`}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {review.logo ? (
                  <Image src={review.logo} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-lg" />
                ) : (
                  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-sm font-semibold text-[#0b1f10]">{review.initials}</span>
                )}
                <div>
                  <div className="font-semibold">{review.author}</div>
                  <div className="mt-0.5 text-xs text-white/68">{review.kind} · {review.source}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-12 grid border-t border-white/[0.08] sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {platforms.map((platform) => {
            const Logo = platform.logo;
            return (
              <li key={platform.name}>
                <a href={platform.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border-b border-white/[0.08] py-5">
                  <span className="flex items-center gap-3">
                    <Logo className="h-7 w-7 shrink-0" />
                    <span>
                      <span className="block font-semibold">{platform.name}</span>
                      <span className="block text-xs text-white/68">{platform.detail}</span>
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-xl font-semibold text-[#0b1f10]">
                    {platform.score}
                    <HugeiconsIcon icon={ArrowRightIcon} size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <CampaignExamples />
      <CardSection kicker="Proof" title="Real numbers, real reviews." cards={[33, 39, 38]} />
      <Section tone="mint" labelledBy="next-heading">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow tone="mint">Your business next</Eyebrow>
            <h2 id="next-heading" className="mt-3 font-sans text-[32px] font-semibold leading-[1.05] tracking-[-.045em] [text-wrap:balance] sm:text-5xl">Find out where your next booked jobs will come from.</h2>
            <p className="mt-5 max-w-xl leading-7 text-white/83">Take the free 2-minute Growth Check, or send us your website and city for a free plan.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink href="/tools/growth-check" variant="green">Take the Growth Check</ButtonLink>
            <ButtonLink href="/contact" variant="outlineDark">Get a free plan</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
