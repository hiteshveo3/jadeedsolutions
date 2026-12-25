import type { Metadata } from "next";
import { ArtGrid } from "@/components/site/ArtGrid";
import { londonArt } from "@/lib/art-placements";
import {
  CheckCircleIcon,
  GlobeIcon,
  HugeiconsIcon,
  LocationIcon,
  MegaphoneIcon,
  PhoneIcon,
  SeoIcon,
  StarIcon,
  TargetIcon,
  WhatsappIcon,
  type IconSvgElement,
} from "@/components/icons";
import { DubaiFeeCalculator } from "@/components/landing/DubaiFeeCalculator";
import { DubaiInteriorForm } from "@/components/landing/DubaiInteriorForm";
import { ButtonLink, Eyebrow, FaqCards, JsonLd, Section, SectionHeader, faqSchema } from "@/components/site/ui";
import { publishedCaseStudies } from "@/lib/case-studies";
import { sumVolume } from "@/lib/dubai-interior";
import { londonAverageKd as averageBuyerKd, londonDemandGroups as demandGroups, londonFaqs as dubaiFaqs, londonOffer as dubaiOffer, londonTotalVolume as totalBuyerVolume } from "@/lib/london-interior";
import { clientReviews, trustpilotAggregate } from "@/lib/reviews";
import { defaultOgImage, siteConfig } from "@/lib/site";

const title = "Interior design marketing in London";
const description =
  "We bring London interior design studios high-value home and commercial enquiries through SEO, Google Ads and a website that converts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}${dubaiOffer.path}` },
  openGraph: { title, description, url: `${siteConfig.url}${dubaiOffer.path}`, type: "website", images: [defaultOgImage] },
};

const whatsappLink = `${siteConfig.whatsappHref}?text=${encodeURIComponent("Hi Jadeed, I run an interior design studio in London and I'd like the written assessment and the 5% offer.")}`;

const painPoints = [
  { title: "Studios that rank get the call first", text: "Most people hiring a designer search Google, open the first few results and message the one that looks credible. If you are not there, you are not considered." },
  { title: "Instagram alone does not rank", text: "A beautiful feed is not the same as being found for “interior designer chelsea”. Search needs a page for each area and project type." },
  { title: "Directories take the lead, not you", text: "Listing sites rank for “interior design near me” and sell the enquiry on to your competitors." },
  { title: "Slow replies lose paid projects", text: "An enquiry that waits a day is often gone. We track every call and WhatsApp so nothing sits unanswered." },
];

const system: { icon: IconSvgElement; title: string; text: string }[] = [
  { icon: GlobeIcon, title: "A portfolio site built to win projects", text: "Fast, mobile-first, and designed to look as good as your portfolio. Each area and project type gets its own page: Mayfair, Chelsea, Surrey, hospitality, offices." },
  { icon: SeoIcon, title: "Google rankings for the searches that matter", text: "Pages aimed at “interior designer mayfair”, “interior design kensington”, Surrey and the neighbourhood searches around your studio." },
  { icon: LocationIcon, title: "Google Maps and Business Profile", text: "Your profile set up, completed and kept active, so you appear when someone searches near Chelsea, Marylebone, Fulham or Hampstead." },
  { icon: MegaphoneIcon, title: "Google Ads on high-intent searches", text: "Targeted campaigns for people ready to hire, so enquiries can start before your rankings mature. Ad spend is paid by you, directly, to Google." },
  { icon: TargetIcon, title: "Tracked enquiries, not guesses", text: "Every call, form and WhatsApp message is tracked, and a shared record shows which became a paid project." },
  { icon: PhoneIcon, title: "A fast reply routine", text: "A short follow-up process so a serious enquiry gets a human answer while the client is still comparing studios." },
];

const steps = [
  { title: "Free London audit", text: `We check your site, Google ranking and the studios beating you, and reply within ${dubaiOffer.auditReplyHours} hours.` },
  { title: "Agree the plan and territory", text: "You see exactly what we will build and which area and project types we cover for you." },
  { title: "We build and launch", text: "Website, profile, tracking and campaigns, all in accounts that stay in your name." },
  { title: "You pay when clients pay", text: `${dubaiOffer.feePercent}% of each paid invoice that came through Jadeed. Charged only after your client has paid you.` },
];

const goodFit = [
  "A UK-registered interior design studio",
  "Capacity to take on more home, office or hospitality projects",
  "Project values that leave room for a 5% fee",
  "A quick way to answer new enquiries on phone and WhatsApp",
  "Willingness to tell us which enquiries became paid projects",
];

const notFit = [
  "You want a guaranteed number of projects. No honest agency can promise that.",
  "You do not have the capacity for more work right now.",
  "You are not willing to keep tracking switched on.",
];

const reviews = clientReviews.filter((r) => r.rating === 5).slice(0, 3);
const uaeCase = publishedCaseStudies().find((c) => c.id === "alpha-movers");

const card = "rounded-[16px] border border-white/[0.08] bg-white/[0.05] p-6 sm:p-7";
const maxVolume = Math.max(...demandGroups.map((g) => sumVolume(g.keywords)));

export default function LondonInteriorDesignPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Interior design marketing for London companies",
              serviceType: "SEO, Google Ads and web design for interior design companies",
              areaServed: { "@type": "City", name: "London" },
              provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
              description,
            },
            faqSchema(dubaiFaqs.map((f) => ({ question: f.question, answer: f.answer }))),
          ],
        }}
      />

      {/* 1 · Hero with the form above the fold */}
      <section className="relative overflow-hidden bg-glow text-white">
        <div className="container relative max-w-[1200px] pb-14 pt-28 sm:pt-36 sm:pb-20">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-start lg:gap-14">
            <div>
              <Eyebrow>For London interior design studios</Eyebrow>
              <h1 className="mt-5 text-[38px] leading-[1] tracking-[-.045em] [text-wrap:balance] min-[420px]:text-[44px] sm:text-[56px] lg:text-[62px]">
                More high-value home and commercial projects for your <span className="text-[#0b1f10]">London studio.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-7 text-white/80 sm:text-xl sm:leading-8">
                We build the website, Google rankings and ads that bring qualified project enquiries. <strong className="font-semibold text-white">No upfront fee. Just {dubaiOffer.feePercent}% of what your clients pay you.</strong>
              </p>

              <ul className="mt-7 grid gap-3 text-[16px] text-white/85">
                {[
                  `${dubaiOffer.feePercent}% industry rate, half our standard ${dubaiOffer.standardPercent}%`,
                  "No upfront fee and no fixed monthly fee",
                  `Our ${dubaiOffer.feePercent}% is charged only after your client pays you`,
                  "Third-party costs agreed in writing first",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <HugeiconsIcon icon={CheckCircleIcon} size={22} className="mt-0.5 text-[#0b1f10]" />
                    {line}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#audit">Get my free London audit</ButtonLink>
                <ButtonLink href={whatsappLink} variant="outlineLight" icon={WhatsappIcon}>WhatsApp us</ButtonLink>
              </div>

              <a href={trustpilotAggregate.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-white">
                <span className="inline-flex items-center gap-1 text-[#0b1f10]"><HugeiconsIcon icon={StarIcon} size={16} variant="Bold" /> {trustpilotAggregate.score}</span>
                <span>{trustpilotAggregate.label} · clients in the UK, US, Canada and UAE</span>
              </a>
            </div>

            <DubaiInteriorForm id="audit" market="London" />
          </div>
        </div>
      </section>

      {/* 2 · Demand */}
      <Section id="demand" labelledBy="demand-heading">
        <SectionHeader
          eyebrow="Real London search data"
          id="demand-heading"
          title={<>About {Math.floor(totalBuyerVolume / 1000)},000 UK searches a month are from people looking for a designer in and around London.</>}
          lead={`Monthly searches for buyer terms in the UK (Semrush). The average keyword difficulty is only ${averageBuyerKd}%, so a studio with the right pages can compete.`}
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {demandGroups.map((group) => {
            const total = sumVolume(group.keywords);
            return (
              <div key={group.id} className={card}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl tracking-[-.03em]">{group.title}</h3>
                  <p className="text-2xl font-semibold tracking-[-.04em] text-[#0b1f10]">{total.toLocaleString("en-US")}<span className="ml-1 text-xs font-medium text-[#5a6156]">/mo</span></p>
                </div>
                <p className="mt-1 text-sm text-white/65">{group.blurb}</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden="true">
                  <div className="h-full rounded-full bg-[#2e7d3c]" style={{ width: `${Math.max(6, (total / maxVolume) * 100)}%` }} />
                </div>
                <ul className="mt-4 divide-y divide-white/[0.06] text-[15px]">
                  {group.keywords.slice(0, 4).map((k) => (
                    <li key={k.term} className="flex items-center justify-between gap-4 py-2">
                      <span className="text-white/85">{k.term}</span>
                      <span className="shrink-0 tabular-nums text-white/60">{k.volume.toLocaleString("en-US")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <div className="flex flex-col justify-center rounded-[16px] bg-[#f4f6ef] p-6 sm:p-8">
            <p className="text-3xl tracking-[-.04em] sm:text-4xl">Those homeowners are choosing a studio today.</p>
            <p className="mt-3 leading-7 text-white/75">Whoever shows up on Google with a credible site and a quick reply gets the first conversation.</p>
            <div className="mt-6"><ButtonLink href="#audit">See where you stand</ButtonLink></div>
          </div>
        </div>
        <p className="mt-5 text-xs text-[#5a6156]">Source: Semrush, UK database, monthly searches. Internship, course and web-design searches are excluded. Volumes are estimates.</p>
      </Section>

      {/* 3 · Problem */}
      <Section labelledBy="problem-heading">
        <SectionHeader eyebrow="Why good studios miss out" id="problem-heading" title="Great work does not win projects if clients cannot find it." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {painPoints.map((p, i) => (
            <div key={p.title} className={card}>
              <span className="text-3xl font-semibold leading-none tracking-[-.05em] text-[#0b1f10]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-xl tracking-[-.03em]">{p.title}</h3>
              <p className="mt-2 leading-7 text-white/72">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 4 · What we build */}
      <Section labelledBy="system-heading">
        <SectionHeader eyebrow="What we build for you" id="system-heading" title="One system that turns London searches into project enquiries." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {system.map((item) => (
            <div key={item.title} className={card}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e6ecdc] text-[#0b1f10]">
                <HugeiconsIcon icon={item.icon} size={22} />
              </span>
              <h3 className="mt-4 text-xl tracking-[-.03em]">{item.title}</h3>
              <p className="mt-2 leading-7 text-white/72">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5 · The offer */}
      <Section id="offer" labelledBy="offer-heading">
        <SectionHeader
          eyebrow="London interior design offer"
          id="offer-heading"
          title={<>{dubaiOffer.feePercent}% of paid invoices. No upfront fee.</>}
          lead={`Our standard Growth Partnership is ${dubaiOffer.standardPercent}%. For interior design studios in London it is ${dubaiOffer.feePercent}%, because project values are high.`}
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div className={card}>
            <p className="text-7xl font-semibold leading-none tracking-[-.06em] text-[#0b1f10]">{dubaiOffer.feePercent}%</p>
            <p className="mt-2 text-white/70">of the full client invoice, after it is paid</p>
            <ul className="mt-6 grid gap-3 text-[16px] text-white/85">
              {[
                "No upfront fee and no fixed monthly fee",
                "12-month initial term",
                "Calls, enquiries and quotes carry no extra fee",
                "No fee on clients you already had",
                "No fee on a refunded or reversed payment",
                `${dubaiOffer.minimumTermMonths}-month start, then month to month`,
                "One studio per agreed territory, in writing",
                "Domain, site and accounts stay in your name",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <HugeiconsIcon icon={CheckCircleIcon} size={20} className="mt-0.5 text-[#0b1f10]" />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-7"><ButtonLink href="#audit">Claim the {dubaiOffer.feePercent}% rate</ButtonLink></div>
          </div>
          <DubaiFeeCalculator currency="£" />
        </div>
      </Section>

      {/* 6 · How it works */}
      <Section labelledBy="steps-heading">
        <SectionHeader eyebrow="How it works" id="steps-heading" title="Four steps, and everything is clear from day one." />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className={card}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e6ecdc] text-sm font-semibold text-[#0b1f10]">{i + 1}</span>
              <h3 className="mt-4 text-xl tracking-[-.03em]">{s.title}</h3>
              <p className="mt-2 leading-7 text-white/72">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 7 · Proof */}
      <Section labelledBy="proof-heading">
        <SectionHeader eyebrow="Proof, not promises" id="proof-heading" title="Real London results, on the same model." />
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
          {uaeCase && (
            <div className={card}>
              <p className="text-[13px] font-medium text-[#0b1f10]">{uaeCase.location} · {uaeCase.industry}</p>
              <h3 className="mt-2 text-2xl tracking-[-.04em]">{uaeCase.client}</h3>
              <p className="mt-3 leading-7 text-white/75">Website, app, SEO and paid acquisition for a London removals company, paid as a percentage of bookings.</p>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {uaeCase.metrics.slice(0, 4).map((m) => (
                  <div key={m.label} className="rounded-[18px] bg-white/[0.05] p-4">
                    <dt className="text-xs text-white/60">{m.label}</dt>
                    <dd className="mt-1 text-2xl font-semibold tracking-[-.04em] text-[#0b1f10]">{m.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-[#5a6156]">Removals, not interior design, shown as an example of the same approach in London. Figures from Jadeed's case study; Search Console captured 19 October 2026.</p>
            </div>
          )}
          <div className="grid gap-4">
            {reviews.map((r) => (
              <figure key={r.name + r.quote.slice(0, 12)} className={card}>
                <div className="flex gap-1 text-[#0b1f10]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((n) => <HugeiconsIcon key={n} icon={StarIcon} size={16} variant="Bold" />)}
                </div>
                <blockquote className="mt-3 text-[15px] leading-7 text-white/82">{r.quote}</blockquote>
                <figcaption className="mt-3 text-sm font-semibold">{r.name}<span className="font-normal text-[#5a6156]"> · {r.source}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      {/* 8 · Fit */}
      <Section labelledBy="fit-heading">
        <SectionHeader eyebrow="Is it for you?" id="fit-heading" title="We choose our partners as carefully as you choose clients." />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className={card}>
            <h3 className="text-xl tracking-[-.03em] text-[#0b1f10]">A good fit</h3>
            <ul className="mt-4 grid gap-3">
              {goodFit.map((line) => (
                <li key={line} className="flex items-start gap-3 text-white/85"><HugeiconsIcon icon={CheckCircleIcon} size={20} className="mt-0.5 text-[#0b1f10]" />{line}</li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <h3 className="text-xl tracking-[-.03em]">Probably not for you if</h3>
            <ul className="mt-4 grid gap-3">
              {notFit.map((line) => (
                <li key={line} className="flex items-start gap-3 text-white/72"><span aria-hidden="true" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center text-[#5a6156]">–</span>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 9 · FAQ */}
      <Section narrow labelledBy="faq-heading">
        <SectionHeader eyebrow="Clear answers" id="faq-heading" title="Questions London studios ask us." />
        <div className="mt-10"><FaqCards items={dubaiFaqs} /></div>
      </Section>

      {/* 10 · Final CTA with a second form */}
      <Section id="apply" labelledBy="final-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center lg:gap-14">
          <div>
            <Eyebrow>Ready when you are</Eyebrow>
            <h2 id="final-heading" className="mt-4 text-[34px] leading-[1.02] tracking-[-.04em] [text-wrap:balance] sm:text-5xl">Let the next Mayfair client find <span className="text-[#0b1f10]">you</span>.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/78">Get the written assessment and see what we would change. If it is a fit, you pay {dubaiOffer.feePercent}% of paid invoices. If not, you keep the audit.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink} icon={WhatsappIcon}>WhatsApp us</ButtonLink>
              <ButtonLink href={`tel:${siteConfig.phoneHref}`} variant="outlineLight" icon={PhoneIcon}>Call {siteConfig.phone}</ButtonLink>
            </div>
          </div>
          <DubaiInteriorForm id="audit-bottom" market="London" />
        </div>
      </Section>

      {/* Sticky mobile bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/[0.08] bg-[#ffffff]/95 px-4 py-3 backdrop-blur md:hidden">
        <a href="#audit" className="flex h-12 flex-1 items-center justify-center rounded-[10px] bg-[#a6e22e] text-sm font-medium text-[#0b1f10]">Free London audit</a>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us" className="grid h-12 w-12 place-items-center rounded-full bg-white/[0.1] text-white">
          <HugeiconsIcon icon={WhatsappIcon} size={22} />
        </a>
      </div>
      <div className="h-20 md:hidden" aria-hidden="true" />
      <ArtGrid set={londonArt} tone="sage" />
    </>
  );
}
