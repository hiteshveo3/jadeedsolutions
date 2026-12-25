/* Homepage in the AFS Removals layout (preview, 19 Dec 2026, owner request: "same type of spacing").
   Layout, grid ratios and spacing follow the reference; content, colours, fonts and icons are
   Jadeed's own (editorial system, Iconsax Linear). Only verified figures: Trustpilot 4.0 from 3
   reviews (lib/reviews.ts). Promise and estimator wording are proposals awaiting approval. */
import { ArrowRight, Chart2, DocumentText, Like, TickCircle } from "@/components/glyphs";
import { AppWindow, Robot, SearchGrowth, WebsiteCode } from "@/components/jadeed-global/jadeed-icons";
import { BookedJobs } from "./BookedJobs"; // the earlier canvas version: ./HowItWorks
import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import { homeFaqs } from "@/components/home/HomeSections";
import { FaqBoard } from "./FaqBoard";
import { trustpilotAggregate } from "@/lib/reviews";
import { AfsEstimator } from "./AfsEstimator";
import { AfsIndustries } from "./AfsIndustries";
import { HeroFilm } from "./HeroFilm";
import { PlainAnswers } from "./PlainAnswers";
import { ShortLessons } from "./ShortLessons";
import { ReviewsStage } from "./ReviewsStage";
import { WhatWeRun } from "./WhatWeRun";
import { TermsArt } from "./drawn";
import { EditorialImage } from "@/components/site/EditorialImage";
import { SectionHead, Stars, TextLink, ic, kicker, pillOutline, pillPrimary, section, wrap } from "./ui";

type IconT = ComponentType<{ size?: number; variant?: "Linear"; color?: string; className?: string }>;

/* ---------- 1 HERO ---------- */
function Hero() {
  return (
    <section className="pb-4 pt-6 lg:pt-4" aria-labelledby="h-hero">
      {/* The text keeps the page margin; the film runs to the right edge of the screen. */}
      <div className="grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-10 lg:pl-[max(2rem,calc((100%-1272px)/2+2rem))] lg:pr-0">
        <div>
          <p className={kicker}>Growth partner for service businesses</p>
          <h1 id="h-hero" className="text-[clamp(2.75rem,12.5vw,4rem)] tracking-[-0.03em] lg:text-[clamp(3rem,min(5vw,9vh),4.875rem)]">
            <span className="block leading-[1.06] text-[#5a6156]">We build<br />the systems.</span>
            <span className="block leading-[1.06]">You build<br />the business.</span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-[18px] leading-[1.6] text-[#4a544a]">Websites, marketing, software and AI, working together to help you start, run and grow your service business.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#apply" className={pillPrimary}>Apply for a Growth Partnership</a>
            <a href="#estimator" className={pillOutline}>Try it on your numbers</a>
          </div>
          <p className="mt-6 text-[18px] leading-[1.4]">No setup fee. No monthly fee.</p>
          <p className="mt-1 max-w-[34rem] text-[15px] leading-[1.5] text-[#5a6156]">We are paid a share of the eligible revenue we help bring in, agreed in writing.</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6">
            <span className="inline-flex items-center gap-2 text-[15px]">
              {trustpilotAggregate.score}
              <Stars value={Number(trustpilotAggregate.score)} size={16} />
              <a href={trustpilotAggregate.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-[#4a544a] underline decoration-[#0b1f10]/30 underline-offset-4 hover:text-[#2e7d3c]">{trustpilotAggregate.label}</a>
            </span>
            <TextLink href="/portfolio" label="See our work" className="text-[15px]" />
          </div>
        </div>
        <HeroFilm />
      </div>
    </section>
  );
}

/* ---------- 2 SERVICES (reference: service cards, xl:grid-cols-6 with col-span-2) ---------- */
const caps: { title: string; text: string; href: string; img: string; alt: string; fit: "cover" | "contain"; Icon: IconT }[] = [
  { title: "Websites", text: "Custom-built, fast, multilingual, and designed around enquiries and bookings.", href: "/services/web-development", img: "/case-studies/just-shine/live-mobile-dec-2026.webp", alt: "Just Shine Cleaning website on a phone", fit: "cover", Icon: WebsiteCode },
  { title: "Software and apps", text: "Quote calculators, booking tools and portals for your customers and team.", href: "/services/app-development", img: "/case-studies/apps/cleaning-booking-flow-crop.webp", alt: "Online booking flow we built for a cleaning company", fit: "cover", Icon: AppWindow },
  { title: "Continuous SEO", text: "Local, technical and AI-search visibility, built into the site structure.", href: "/services/seo", img: "/case-studies/alpha-movers/gsc-3-months-dec-2026.webp", alt: "Alpha Movers Google Search Console, last 3 months", fit: "contain", Icon: SearchGrowth },
  { title: "Social media", text: "7 posts and 1 video every week, adapted to the platforms we agree.", href: "/services", img: "/images/marketing/social-platforms-laptop.webp", alt: "Person posting to social media from a laptop", fit: "cover", Icon: Like },
  { title: "AI and automation", text: "Enquiries sorted and replies drafted faster, with a person checking what matters.", href: "/services", img: "/images/marketing/customer-support-headset.webp", alt: "Customer support assistant with a headset", fit: "cover", Icon: Robot },
  { title: "Business intelligence", text: "One shared dashboard: enquiries, bookings and revenue by source.", href: "/reporting", img: "/case-studies/apps/cleaning-bookings-admin-crop.webp", alt: "Bookings admin screen we built", fit: "cover", Icon: Chart2 },
];

function Services() {
  return (
    <section id="services" className={section} aria-labelledby="h-services">
      <div className={wrap}>
        <SectionHead id="h-services" eyebrow="What we run" title="Everything your business needs online," accent="working as one." intro="Each part feeds the next, and all of it reports into one place." link={{ href: "/services", label: "All services" }} />
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          {caps.map(({ title, text, href, img, alt, fit, Icon }) => (
            <li key={title} className="group relative flex flex-col rounded-[16px] bg-[#f4f6ef] p-4 lg:p-5 xl:col-span-2">
              <div className="aspect-square overflow-hidden rounded-[12px] bg-[#fff]">
                <img src={img} alt={alt} loading="lazy" decoding="async" className={`h-full w-full ${fit === "cover" ? "object-cover object-top" : "object-contain p-3"}`} />
              </div>
              <div className="mt-5">
                <h3 className="flex items-center gap-2 text-[22px] leading-[1.25]">
                  <Icon size={22} {...ic} className="shrink-0 text-[#2e7d3c]" />
                  <a href={href} className="text-[#0b1f10] no-underline after:absolute after:inset-0 after:rounded-[16px]">{title}</a>
                </h3>
                <p className="mt-1 text-[15px] leading-[1.55] text-[#4a544a]">{text}</p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <span className="text-[14px] font-medium text-[#1f3a24]">In every partnership</span>
                <span aria-hidden="true" className="inline-flex min-h-11 items-center rounded-full border border-[#c9d0c2] bg-[#fff] px-4 text-[14px] font-medium transition-colors duration-200 group-hover:border-[#0b1f10]">Learn more</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 7 PROMISE (reference: 3 cards with icon tiles) ---------- */
const promises: { title: string; text: string; art: string }[] = [
  { title: "Terms in writing first", text: "The rate and what counts as eligible revenue are agreed before any work starts.", art: "clear-contract" },
  { title: "One shared dashboard", text: "Enquiries, bookings and revenue by source, visible to both sides. Reported by the 7th, settled by the 14th.", art: "custom-dashboard" },
  { title: "No guarantees we cannot keep", text: "We commit to the agreed work, open reporting and quarterly reviews, not to rankings or revenue.", art: "quality-assurance" },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Promise() {
  return (
    <section className={section} aria-labelledby="h-promise">
      <div className={wrap}>
        <SectionHead id="h-promise" eyebrow="What every partnership comes with" title="Three promises" accent="we can keep." link={{ href: "/profit-share-handbook", label: "Full terms" }} />
        <ul className="grid gap-4 md:grid-cols-3">
          {promises.map(({ title, text, art }) => (
            <li key={title} className="rounded-[16px] bg-[#f4f6ef] p-6 lg:p-8">
              <div className="mb-6 flex h-44 items-center justify-center">
                <EditorialImage name={art} size={176} className="h-44 w-44" />
              </div>
              <h3 className="text-[22px] leading-[1.25]">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#4a544a]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 8 GUIDES (reference: 3 image cards, snap scroller on phones) ---------- */
const guides = [
  { cat: "All services", title: "Website, SEO, app, or Growth Partnership? How to choose", href: "/guides/website-seo-app-or-10-percent", img: "/images/marketing/business-owner-laptop.webp", alt: "Business owner working on a laptop" },
  { cat: "Cleaners", title: "How cleaning companies get more bookings online", href: "/guides/how-cleaning-companies-get-more-bookings", img: "/images/industries/house-cleaning-kitchen-cleaner.webp", alt: "Cleaner holding a cloth in a kitchen" },
  { cat: "Plumbers", title: "How plumbers get more jobs online, without wasting ad spend", href: "/guides/how-plumbers-get-more-jobs-online", img: "/images/industries/plumber-home-service-customer-visit.webp", alt: "Home service technician talking with a homeowner" },
];
const guideImages = ["website-design", "cleaning", "plumbing"];

function Guides({ drawn }: { drawn?: boolean }) {
  return (
    <section className={section} aria-labelledby="h-guides">
      <div className={wrap}>
        <SectionHead id="h-guides" eyebrow="Guides" title="Advice for owners," accent="no sales pitch." link={{ href: "/guides", label: "All guides" }} />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 sm:scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {guides.map((g, i) => (
            <li key={g.href} className="card-lift group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-[16px] border border-[#e3e7dc] bg-[#fff] md:w-auto">
              <div className="aspect-[3/2] overflow-hidden bg-[#f4f6ef]">{drawn ? (
                <div className="flex h-full items-center justify-center p-5">
                  <EditorialImage name={guideImages[i]} size={164} className="h-full w-auto max-h-[164px]" />
                </div>
              ) : <img src={g.img} alt={g.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />}</div>
              <div className="p-5">
                <p className="text-[13px] text-[#5a6156]">{g.cat}</p>
                <h3 className="mt-1 text-[19px] leading-[1.35]"><Link href={g.href} className="text-[#0b1f10] no-underline after:absolute after:inset-0 group-hover:text-[#2e7d3c]">{g.title}</Link></h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 9 FAQ (kept from the live homepage: its FAQPage schema needs it) ---------- */
function Faq() {
  return (
    <section id="faq" className={section} aria-labelledby="h-faq">
      <div className={wrap}>
        <SectionHead id="h-faq" eyebrow="FAQ" title="Questions owners" accent="ask first." link={{ href: "/profit-share-handbook", label: "All terms" }} />
        <FaqBoard faqs={homeFaqs} />
      </div>
    </section>
  );
}

/* ---------- 10 CTA BAND (reference: rounded 2rem band, 7fr / 5fr, image on an arch) ---------- */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function CtaBand({ drawn }: { drawn?: boolean }) {
  const ticks = ["No setup fee", "No monthly fee", "12-month term"];
  return (
    <section className="pb-6 pt-14 lg:pt-[88px]" aria-labelledby="h-cta">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-[#143c1f] text-[#eef2e7] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="p-6 pt-8 sm:p-10 lg:p-12">
            <h2 id="h-cta" className="max-w-[18ch] text-[2.125rem] leading-[1.1] text-[#f4f7ee] sm:text-[2.75rem] lg:text-[3.25rem]">See the terms before you sign anything.</h2>
            <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.6] text-[#c9d4c5] sm:text-[18px]">Tell us about your business. We read every application and reply if we can help. No sales call, no obligation.</p>
            <div className="mt-8 flex flex-wrap gap-3 [&>a]:w-full sm:[&>a]:w-auto">
              <a href="/apply?from=home&service=partnership" rel="noreferrer" className={pillPrimary}>Apply for a Growth Partnership</a>
              <a href="/profit-share-handbook" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[rgba(255,255,255,0.1)] pl-5 pr-6 text-[16px] font-medium text-[#f4f7ee] no-underline transition-colors duration-200 hover:bg-[rgba(255,255,255,0.16)]"><DocumentText size={20} {...ic} className="text-[#bdec5c]" />Read the full terms<ArrowRight size={18} {...ic} className="transition-transform duration-200 group-hover:translate-x-0.5" /></a>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-[15px] text-[#c9d4c5] sm:flex-row sm:flex-wrap sm:gap-x-6">
              {ticks.map((t) => <li key={t} className="flex items-center gap-2 whitespace-nowrap"><TickCircle size={18} {...ic} className="shrink-0 text-[#c7dcb4]" />{t}</li>)}
            </ul>
          </div>
          <div className="relative min-h-[22rem] overflow-hidden md:min-h-[28rem]">
            {drawn ? <TermsArt /> : <>
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-[82%] w-[74%] max-w-[22rem] -translate-x-1/2 rounded-t-full bg-[rgba(255,255,255,0.08)]" />
            <img src="/people/grow-cutout-900.webp" alt="Business owner with a laptop" width={900} height={744} loading="lazy" decoding="async" className="absolute bottom-0 left-1/2 h-[90%] w-auto max-w-none -translate-x-1/2" />
            </>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 11 APPLY (the live form, so every "Apply" button lands somewhere) ---------- */
function Apply() {
  return (
    <section id="apply" className={section} aria-labelledby="h-apply">
      <div className={wrap}>
        <div className="rounded-[2rem] bg-[#143c1f] px-6 py-10 text-center sm:px-10 lg:py-14">
          <h2 id="h-apply" className="!text-[#f4f7ee] text-[30px] leading-[1.15] sm:text-[40px]">Tell us about your business.</h2>
          <p className="mx-auto mt-3 max-w-[46ch] text-[17px] leading-[1.6] text-[#c9d4c5]">Choose a service, then sign in with your email to apply. No call to book. We read every application ourselves; selected applicants usually receive a written review in about five working days. Terms are agreed in writing before any work.</p>
          <a href="/apply?from=home&service=partnership" rel="noreferrer" className={`${pillPrimary} mt-7`}>Apply for a Growth Partnership</a>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 text-[14px] text-[#c9d4c5]">
            <span>Only need one thing?</span>
            <a href="/apply?from=home&service=package" className="inline-flex min-h-11 items-center text-[#f4f7ee] underline underline-offset-4">A single service</a>
            <a href="/apply?from=home&service=software" className="inline-flex min-h-11 items-center text-[#f4f7ee] underline underline-offset-4">Software only</a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* newRun shows the 19 Dec trial of section 2 (home-afs/what-we-run); the main preview keeps the old one. */
export function HomeAfs({ newRun = false, top, calculator = true }: { newRun?: boolean; top?: ReactNode; calculator?: boolean }) {
  return (
    <>
      {/* home-saas passes its own top in place of the hero and services */}
      {top ?? <><Hero />{newRun ? <WhatWeRun /> : <Services />}</>}
      {/* false when `top` already holds it */}
      {calculator && <AfsEstimator />}
      <BookedJobs />
      {/* after the film: how it works first, then the owners confirm it; also keeps two dark sections apart */}
      <ReviewsStage />
      <AfsIndustries />
      <Guides drawn={!!top} />
      <ShortLessons />
      <PlainAnswers />
      <Faq />
      <Apply />
    </>
  );
}
