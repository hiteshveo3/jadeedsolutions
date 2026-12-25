import { FilmButton } from "@/components/films/FilmButton";
import { CardSection } from "@/components/cards/CardSection";
import { ArtGrid } from "@/components/site/ArtGrid";
import { growthArt, officeArt } from "@/lib/art-placements";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown2, ArrowRight2, Global, ShieldTick, TickCircle } from "@/components/glyphs";
import { ApplyForm } from "@/components/go-independent/ApplyForm";
import { CompareMatrix } from "@/components/go-independent/CompareMatrix";
import { FeeCalculator } from "@/components/go-independent/FeeCalculator";
import { GiHeader } from "@/components/go-independent/GiHeader";
import { PhoneBar } from "@/components/go-independent/PhoneBar";
import { Eyebrow, SectionHead, Spark } from "@/components/go-independent/bits";
import { BrandVisual, DiscoveryVisual, GrowthVisual, PipelineVisual, ReputationVisual, WebsiteVisual } from "@/components/go-independent/BuildVisuals";
import { giExperience, giFaq, giHeroPhoto, giStages, giTeam, giTrades, giWeRun, giYouRun } from "@/lib/go-independent";
import { siteConfig } from "@/lib/site";

/* Go Independent: the London kitchens and joinery partnership (5% track).
   Local review build: noindex, no canonical, and not linked from the nav, footer,
   sitemap, pricing or chat. */
const title = "Start your own kitchen or joinery business in London | Go Independent | Jadeed Solutions";
const description =
  "For experienced kitchen fitters, joiners and fitted-furniture makers going independent in London. We build and run your brand, website and enquiry systems: £0 upfront, £0 monthly, 5% of eligible invoices.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: { type: "website", locale: "en_GB", url: "/go-independent", siteName: "Jadeed Solutions", title: "Go Independent: own your kitchen or joinery business", description },
  twitter: { card: "summary_large_image", title: "Go Independent: own your kitchen or joinery business", description },
};

export default function GoIndependentPage() {
  return (
    <>
      <GiHeader />
      <Hero />
      <BuildTogether />
      <Fee />
      <Compare />
      <Journey />
      <Credibility />
      <CardSection kicker="Start your own" title="Have the skill? Build the business." cards={[10, 43, 49].map((n) => ({ n, href: "/apply?service=partnership&journey=start&offer=london-start" }))} />
      <ArtGrid set={officeArt} tone="sage" />
      <ArtGrid set={growthArt} />
      <Faq />
      <Apply />
      <PhoneBar />
    </>
  );
}

/* 1 · Hero ------------------------------------------------------------------------- */
function Hero() {
  return (
    <section id="gi-top" aria-labelledby="gi-hero" className="gi-tint pt-8 md:pt-12 xl:pt-14">
      <div className="gi-container grid gap-10 pb-12 lg:grid-cols-[55fr_45fr] lg:items-stretch lg:gap-14 lg:pb-14">
        <div className="flex flex-col justify-center">
          <Eyebrow>Go Independent · London</Eyebrow>
          <h1 id="gi-hero" className="gi-hero-title mt-5">
            <span className="block">You&apos;ve mastered the craft.</span>{" "}
            <span className="block text-[#1d5b34]">
              Now <span className="gi-accent">own</span> the business.
            </span>
          </h1>
          <p className="mt-5 max-w-[36rem] text-[17px] leading-[1.6] text-[#4b5563] sm:text-[18px]">
            For experienced kitchen fitters, joiners and fitted-furniture makers in London. We build and manage your brand, website, Google
            presence and enquiry system. You stay in control of your business.
          </p>

          <dl className="mt-7 grid max-w-[36rem] grid-cols-3 border-y border-[#d9e3cf]">
            {[
              { v: "£0", l: "Upfront agency fee" },
              { v: "£0", l: "Fixed monthly fee" },
              { v: "5%", l: "Of eligible paid invoices" },
            ].map((f, i) => (
              <div key={f.l} className={`flex flex-col-reverse justify-end py-4 ${i > 0 ? "border-l border-[#d9e3cf] pl-4 sm:pl-6" : "pr-4"}`}>
                <dt className="mt-2 text-[13px] leading-snug text-[#4b5563]">{f.l}</dt>
                <dd className="gi-num text-[30px] font-bold leading-none tracking-[-0.04em] sm:text-[36px]">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 max-w-[36rem] text-[13px] leading-relaxed text-[#5b6270]">
            Eligible means paid work from customers who found you through the channels we run. Domain, hosting and any third-party tools are separate.
          </p>

          <FilmButton film="independent" />
          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <a href="#apply" className="gi-hero-cta">
              See if you qualify
              <ArrowRight2 size={18} variant="Linear" color="#111827" />
            </a>
            <a href="#fee" className="gi-hero-link">
              How the 5% works
              <ArrowDown2 size={16} variant="Linear" color="#111827" />
            </a>
          </div>

          <ul className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6" aria-label="Who it's for, and what you keep">
            {["Around five years' experience", "No established business website yet", "Your own brand, website and domain"].map((x) => (
              <li key={x} className="flex items-center gap-2 text-[14px] font-medium text-[#1f2937]">
                <TickCircle size={18} variant="Linear" color="#1d5b34" className="shrink-0" />
                {x}
              </li>
            ))}
          </ul>
        </div>

        <figure className="flex flex-col">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[#e3ead9] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[440px] lg:flex-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={giHeroPhoto.src}
              alt={giHeroPhoto.alt}
              width={1400}
              height={1300}
              className="absolute inset-0 h-full w-full object-cover object-[58%_30%] brightness-[1.1]"
              fetchPriority="high"
            />
          </div>
          <figcaption className="mt-2.5 text-[12px] text-[#5b6270]">
            Illustrative stock photo, not a Jadeed partner.{" "}
            <a href={giHeroPhoto.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#111827]">
              {giHeroPhoto.photographer} / Unsplash
            </a>
          </figcaption>
        </figure>
      </div>

      {/* Who it's for: a static strip, no motion. */}
      <div className="border-y border-[#e5e9e1] bg-[#ffffff]">
        <div className="gi-container flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5b6270]">Built for</span>
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
            {giTrades.map((t) => (
              <li key={t} className="flex items-center gap-2 text-[14px] font-semibold">
                <Spark size={10} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 2 · What we build together --------------------------------------------------------- */
function Tile({ n, title, line, children, className = "" }: { n: string; title: string; line: string; children: React.ReactNode; className?: string }) {
  return (
    <article className={`reveal gi-card flex flex-col gap-5 p-5 sm:p-6 ${className}`}>
      <div className="flex-1">{children}</div>
      <div>
        <p className="gi-num text-[12px] font-semibold text-[#5b6270]">{n}</p>
        <h3 className="mt-1 text-[18px]">{title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[#5b6270]">{line}</p>
      </div>
    </article>
  );
}

function BuildTogether() {
  return (
    <section id="build" aria-labelledby="gi-build" className="gi-section gi-stone">
      <div className="gi-container">
        <SectionHead
          id="gi-build"
          eyebrow="What we build together"
          title="Everything a new business needs to be found and trusted, in your name"
          className="mb-10"
        />
        <div className="grid gap-4 lg:grid-cols-12">
          <Tile n="01" title="A website that wins the quote" line="Your projects, services and areas on your own domain, built for phones first." className="lg:col-span-7 lg:row-span-2">
            <WebsiteVisual />
          </Tile>
          <Tile n="02" title="Found on Google and Maps" line="Your Business Profile and a page for each area you cover." className="lg:col-span-5">
            <DiscoveryVisual />
          </Tile>
          <Tile n="03" title="Every enquiry, quote and job in one place" line="Plus a dashboard showing each eligible invoice and fee." className="lg:col-span-5">
            <PipelineVisual />
          </Tile>
          <Tile n="04" title="A brand that looks established" line="Logo, colours, a simple brand guide, and quote and invoice templates." className="lg:col-span-4">
            <BrandVisual />
          </Tile>
          <Tile n="05" title="A reputation customers can check" line="Review requests after each job, and your projects added with permission." className="lg:col-span-4">
            <ReputationVisual />
          </Tile>
          <Tile n="06" title="Improved every quarter" line="We review what brought paid work and agree what to change next." className="lg:col-span-4">
            <GrowthVisual />
          </Tile>
        </div>

        <div className="reveal mt-4 grid overflow-hidden rounded-[8px] bg-[#ffffff] md:grid-cols-2">
          <div className="p-5 sm:p-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em]">After launch, we keep running</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {giWeRun.map((x) => (
                <li key={x} className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f8ea] px-3 py-1.5 text-[13px] font-semibold ring-1 ring-[#c8ecae]">
                  <TickCircle size={14} variant="Linear" color="#111827" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-[#e5e9e1] p-5 sm:p-6 md:border-l md:border-t-0">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em]">You stay in charge of</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {giYouRun.map((x) => (
                <li key={x} className="rounded-full bg-[#f6f6f4] px-3 py-1.5 text-[13px] ring-1 ring-[#e5e9e1]">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-3 text-[13px] text-[#5b6270]">
          We commit to the work, not to a number of customers. Larger new builds, such as online booking, are agreed with you before work starts.
        </p>
      </div>
    </section>
  );
}

/* 3 · The fee ------------------------------------------------------------------------- */
function Fee() {
  return (
    <section id="fee" aria-labelledby="gi-fee" className="gi-section gi-paper scroll-mt-20">
      <div className="gi-container">
        <div className="reveal grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>The commercial model</Eyebrow>
            <h2 id="gi-fee" className="mt-4 text-[26px] md:text-[34px]">
              We earn when your customers pay.
            </h2>
            <p className="gi-lead mt-4">
              Eligible means paid work from customers who found you through the channels we build and run, logged in your dashboard. Work from your
              existing customers isn&apos;t counted.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { v: "£0", l: "Upfront agency fee" },
              { v: "£0", l: "Fixed monthly fee" },
              { v: "5%", l: "Of each eligible invoice" },
            ].map((s, i) => (
              <li key={s.l} className={`rounded-[8px] p-3 sm:p-5 ${i === 2 ? "bg-[#9fe870]" : "bg-[#eef3e8]"}`}>
                <span className="gi-stat block">{s.v}</span>
                <span className="mt-2 block text-[12px] leading-tight sm:text-[14px]">{s.l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal mt-8">
          <FeeCalculator />
        </div>

        <div className="mt-4 grid gap-3 text-[13px] leading-relaxed text-[#5b6270] md:grid-cols-2">
          <p className="flex gap-2.5">
            <Global size={18} variant="Linear" color="#111827" className="mt-0.5 shrink-0" />
            <span>
              <strong className="text-[#111827]">Separate from our fee:</strong> your domain and hosting (in your name) and any third-party tools you agree
              to. We show those costs before anything is bought.
            </span>
          </p>
          <p className="md:text-right">
            Example only. How the fee treats VAT, deposits and stage payments, and how long a customer counts as introduced by us, are set out in the
            agreement you read before signing.
          </p>
        </div>
      </div>
    </section>
  );
}

/* 4 · Compared ---------------------------------------------------------------------- */
function Compare() {
  return (
    <section id="compare" aria-labelledby="gi-compare" className="gi-section gi-stone">
      <div className="gi-container">
        <SectionHead
          id="gi-compare"
          eyebrow="Compare"
          title="Three ways to find work"
          intro="Each suits different businesses, and many tradespeople use more than one. Terms vary by provider."
          className="mb-8"
        />
        <div className="reveal">
          <CompareMatrix />
        </div>
      </div>
    </section>
  );
}

/* 5 · Journey ----------------------------------------------------------------------------- */
function Journey() {
  return (
    <section id="journey" aria-labelledby="gi-journey" className="gi-section gi-paper">
      <div className="gi-container">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHead id="gi-journey" eyebrow="How it works" title="From first call to a growing business" />
          <ul className="reveal flex flex-wrap gap-2">
            <li className="rounded-full bg-[#eef3e8] px-3.5 py-2 text-[13px] font-semibold">12-month agreement</li>
            <li className="rounded-full bg-[#eef3e8] px-3.5 py-2 text-[13px] font-semibold">Reviewed with you every quarter</li>
          </ul>
        </div>
        <ol className="reveal grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {giStages.map((s, i) => (
            <li key={s.title} className="relative rounded-[8px] border border-[#e5e9e1] bg-[#ffffff] p-5">
              <div className="flex items-center gap-3">
                <span className={`gi-num grid h-8 w-8 place-items-center rounded-full text-[13px] font-bold ${i === 3 ? "bg-[#9fe870]" : "bg-[#111827] text-[#f6f6f4]"}`}>
                  {i + 1}
                </span>
                <span className="h-px flex-1 bg-[#e5e9e1]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-[17px]">{s.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#5b6270]">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[13px] text-[#5b6270]">
          The 12-month agreement and the period in which a customer counts as introduced by us are separate terms, both set out in the agreement.
        </p>
      </div>
    </section>
  );
}

/* 6 · Experience and team ------------------------------------------------------------------- */
function Credibility() {
  return (
    <section id="team" aria-labelledby="gi-team" className="gi-section gi-stone">
      <div className="gi-container grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <SectionHead id="gi-team" eyebrow="Experience" title="Work we've delivered, labelled by market" className="mb-6" />
          <div className="reveal grid gap-3 sm:grid-cols-2">
            {giExperience.map((e) => (
              <article key={e.client} className="gi-card flex flex-col p-5 sm:p-6">
                <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em]">
                  <span className="rounded-[4px] bg-[#111827] px-1.5 py-0.5 text-[#f6f6f4]">{e.region}</span>
                  <span className="text-[#5b6270]">{e.sector}</span>
                </p>
                <h3 className="mt-4 text-[19px]">{e.client}</h3>
                <p className="text-[14px] text-[#5b6270]">{e.where}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {e.did.map((d) => (
                    <li key={d} className="rounded-full bg-[#f6f6f4] px-2.5 py-1 text-[12px] font-semibold ring-1 ring-[#e5e9e1]">
                      {d}
                    </li>
                  ))}
                </ul>
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className="mt-4 text-[14px] font-semibold underline underline-offset-4">
                    View the live site
                  </a>
                ) : null}
              </article>
            ))}
          </div>
          <p className="reveal mt-3 rounded-[8px] border border-[#c8ecae] bg-[#f1f8ea] p-4 text-[14px] leading-relaxed">
            Go Independent is new. Our first London kitchen and joinery partner will be exactly that, and we&apos;ll say so to every applicant.
          </p>
        </div>

        <div className="reveal">
          <h3 className="text-[20px]">Who you&apos;d work with</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-[#5b6270]">A small Jadeed Solutions team in Pakistan, working remotely. Calls are arranged at times that suit you.</p>
          <ul className="mt-5 divide-y divide-[#e5e9e1] overflow-hidden rounded-[8px] bg-[#ffffff]">
            {giTeam.map((m) => (
              <li key={m.name} className="flex items-center gap-4 p-4">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[8px] bg-[#9fe870]">
                  <Image src={m.photo} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold">{m.name}</span>
                  <span className="block text-[13px] font-semibold text-[#5b6270]">{m.role}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-[#5b6270]">{m.focus}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 7 · Questions ------------------------------------------------------------------------- */
function Faq() {
  return (
    <section id="faq" aria-labelledby="gi-faq" className="gi-section gi-paper">
      <div className="gi-container grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="reveal">
          <Eyebrow>Questions</Eyebrow>
          <h2 id="gi-faq" className="mt-4 text-[26px] md:text-[34px]">
            What people ask before going independent
          </h2>
        </div>
        <div className="reveal divide-y divide-[#e5e9e1] border-y border-[#e5e9e1]">
          {giFaq.map((item) => (
            <details key={item.q} data-faq className="gi-faq">
              <summary className="flex min-h-[56px] items-center justify-between gap-6 py-3.5 text-[16px] font-semibold sm:text-[17px]">
                {item.q}
                <ArrowDown2 size={20} variant="Linear" color="#111827" className="gi-faq-icon shrink-0" />
              </summary>
              <p className="max-w-[62ch] pb-5 text-[15px] leading-relaxed text-[#4b5563]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 8 · Apply ----------------------------------------------------------------------------- */
function Apply() {
  return (
    <section id="apply" aria-labelledby="gi-apply" className="gi-section gi-stone scroll-mt-16">
      <div className="gi-container grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="reveal">
          <Eyebrow>Apply</Eyebrow>
          <h2 id="gi-apply" className="mt-4 text-[26px] md:text-[34px]">
            See if you qualify
          </h2>
          <p className="gi-lead mt-4">Five short steps. If the website question rules you out, you&apos;ll know after the first one.</p>
          <ul className="mt-6 space-y-2.5 text-[15px]">
            {["No documents, bank details or ID", "Every applicant gets an answer", "Nothing is signed until you've read the agreement"].map((x) => (
              <li key={x} className="flex gap-2.5">
                <TickCircle size={20} variant="Linear" color="#111827" className="shrink-0" />
                {x}
              </li>
            ))}
          </ul>
          <div id="gi-privacy" className="mt-8 rounded-[8px] border border-[#e5e9e1] bg-[#f6f6f4] p-4 text-[13px] leading-relaxed text-[#4b5563]">
            <p className="flex items-center gap-2 font-semibold text-[#111827]">
              <ShieldTick size={18} variant="Linear" color="#111827" />
              How we use your details
            </p>
            <p className="mt-2">
              Jadeed Solutions uses what you enter only to assess your application and contact you about it. We store it securely with our database
              provider, never sell it, and never add you to marketing lists. You can ask to see or delete it at any time by emailing{" "}
              <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-2">
                {siteConfig.email}
              </a>
              . Full details are in our{" "}
              <a href="/privacy" className="underline underline-offset-2">
                privacy policy
              </a>
              .
            </p>
          </div>
        </div>
        <div className="reveal">
          <ApplyForm />
        </div>
      </div>
    </section>
  );
}
