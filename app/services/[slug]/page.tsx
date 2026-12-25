import { FilmButton } from "@/components/films/FilmButton";
import { CardSection } from "@/components/cards/CardSection";
import { ArtGrid } from "@/components/site/ArtGrid";
import { IllustratedExamples } from "@/components/site/IllustratedExamples";
import { serviceArt } from "@/lib/art-placements";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WhatsappIcon } from "@/components/icons";
import { services, getService } from "@/lib/services";
import { getCaseStudiesForService } from "@/lib/case-studies";
import { getPost } from "@/lib/blog";
import { getGuide } from "@/lib/guides";
import { defaultOgImage, siteConfig } from "@/lib/site";
import { AlphaProof } from "@/components/site/AlphaProof";
import { AdsSimulator, DeviceFrames, EnquirySorter, SearchBeforeAfter, VisibilityGauge } from "@/components/jadeed/tools";
import {
  ButtonLink,
  CheckList,
  Eyebrow,
  FactRows,
  FaqSection,
  FeatureGrid,
  JsonLd,
  LinkRows,
  PageHero,
  Section,
  SectionHeader,
  StatRow,
  Steps,
  TextLink,
} from "@/components/site/ui";

/* "Get a free plan" keeps the service the visitor was reading about; they can still change it. */
const planLabel: Record<string, string> = {
  seo: "Request an SEO plan",
  "web-development": "Request a website plan",
  "digital-advertising": "Request an ads plan",
  "app-development": "Request an app quote",
};
const planHref: Record<string, string> = {
  seo: "/contact?from=contact&service=package&package=seo",
  "web-development": "/contact?from=contact&service=package&package=website",
  "digital-advertising": "/contact?from=contact&service=package&package=ads",
  "app-development": "/contact?from=contact&service=software&package=app",
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const service = getService(params.slug);
  if (!service) return {};
  const url = `${siteConfig.url}/services/${service.slug}`;
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: url },
    openGraph: { title: service.seoTitle, description: service.seoDescription, url, images: [defaultOgImage] },
  };
}

/** Further reading per service: blog posts first, then guides. */
const related: Record<string, { posts: string[]; guides: string[] }> = {
  seo: { posts: ["seo-for-local-service-business-step-by-step", "seo-checklist-2026"], guides: ["how-plumbers-get-more-jobs-online"] },
  "web-development": { posts: ["why-nextjs-for-marketing-sites", "how-to-use-icons-mobile-apps-websites"], guides: ["website-seo-app-or-10-percent"] },
  "app-development": { posts: ["how-to-talk-to-app-clients-restaurant-example", "best-icon-libraries-mobile-apps-websites"], guides: ["website-seo-app-or-10-percent"] },
  "digital-advertising": { posts: ["google-ads-roi-fundamentals", "local-seo-google-ads-service-business"], guides: ["how-cleaning-companies-get-more-bookings"] },
};

const tools: Record<string, { title: string; lead: string; panels: React.ReactNode[] }> = {
  seo: {
    title: "See what better visibility looks like",
    lead: "Drag the dial, flip the switch. Your profile, pages and reviews are what move you up the map.",
    panels: [<VisibilityGauge key="gauge" />, <SearchBeforeAfter key="search" />],
  },
  "digital-advertising": {
    title: "What a month of ads could bring",
    lead: "Move the budget, the price per click and the enquiry rate, and watch the numbers change.",
    panels: [<AdsSimulator key="ads" />],
  },
  "web-development": {
    title: "A website that sorts your enquiries",
    lead: "Three short questions grade each enquiry, so your time goes to the jobs that are ready to book.",
    panels: [<EnquirySorter key="sorter" />, <DeviceFrames key="frames" src="/case-studies/alpha-movers/homepage-oct-2026.webp" url="alphamovers.co.uk" alt="Alpha Movers website built by Jadeed Solutions" />],
  },
  "app-development": {
    title: "Website and app, built as one system",
    lead: "For Alpha Movers we built the website and proposed and shipped a mobile app alongside it.",
    panels: [<DeviceFrames key="frames" src="/case-studies/alpha-movers/homepage-oct-2026.webp" url="alphamovers.co.uk" alt="Alpha Movers website and app by Jadeed Solutions" />],
  },
};

const serviceCards: Record<string, number[]> = {
  seo: [19, 11, 13],
  "web-development": [4, 8, 50],
  "app-development": [4, 28, 22],
  "digital-advertising": [55, 60, 61],
};

export default async function ServiceSlugPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const service = getService(params.slug);
  if (!service) notFound();

  const reading = [
    ...(related[service.slug]?.posts ?? []).map((slug) => getPost(slug)).filter((p): p is NonNullable<typeof p> => Boolean(p)).map((p) => ({ href: `/blog/${p.slug}`, label: p.title, meta: `Blog · ${p.readingTime}` })),
    ...(related[service.slug]?.guides ?? []).map((slug) => getGuide(slug)).filter((g): g is NonNullable<typeof g> => Boolean(g)).map((g) => ({ href: `/guides/${g.slug}`, label: g.title, meta: "Guide" })),
  ];

  const others = services.filter((s) => s.slug !== service.slug);
  const hasAlphaProof = getCaseStudiesForService(service.slug).some((study) => study.id === "alpha-movers");

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    serviceType: service.category,
    url: `${siteConfig.url}/services/${service.slug}`,
    areaServed: ["United Kingdom", "United States"],
    provider: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]}
        eyebrow={service.category}
        title={service.h1}
        lead={<>{service.description}<span className="mt-3 block text-[15px] opacity-80">Requesting a plan takes a quick sign-in first. Prefer to talk? WhatsApp us below.</span></>}
        actions={
          <>
            <ButtonLink href={planHref[service.slug] ?? "/contact"}>{planLabel[service.slug] ?? "Request a plan"}</ButtonLink>
            <ButtonLink href={siteConfig.whatsappHref} variant="outlineLight" icon={WhatsappIcon}>WhatsApp us</ButtonLink>
            <FilmButton film="services" />
          </>
        }
        aside={<FactRows title="At a glance" rows={service.atAGlance} />}
      />

      <nav aria-label="On this page" className="border-b border-[#e3e7dc] bg-[#ffffff]">
        <ul className="container flex max-w-[1200px] flex-wrap gap-x-2 gap-y-1 py-3 text-[15px] font-medium">
          <li className="flex items-center pr-2 text-[#4a544a]">On this page:</li>
          {[
            ["What's included", "#included-heading"],
            ...(service.slug in tools ? [["See it working", "#see-heading"]] : []),
            ["How it works", "#process-heading"],
            ["Pricing", "#cost-heading"],
            ["FAQs", "#faq-heading"],
          ].map(([label, href]) => (
            <li key={href}><a href={href} className="inline-flex min-h-11 items-center rounded-full px-3 text-[#0b1f10] underline decoration-[#98ab96] underline-offset-4 hover:bg-[#eef2e7]">{label}</a></li>
          ))}
        </ul>
      </nav>

      <Section tone="cream" labelledBy="overview-heading">
        <SectionHeader id="overview-heading" eyebrow={service.tagline} title={service.overview.heading} />
        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <div className="space-y-5 text-lg leading-8 text-white/78">
            {service.overview.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
          </div>
          <StatRow items={service.stats} columns={2} />
        </div>
      </Section>

      {/* See it working — interactive tools from the design lab, one set per service. */}
      {service.slug in tools && (
        <Section tone="green" labelledBy="see-heading">
          <SectionHeader id="see-heading" tone="green" eyebrow="See it working" title={tools[service.slug].title} lead={tools[service.slug].lead} />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {tools[service.slug].panels.map((panel, i) => (
              <div key={i} className={`min-w-0 surface rounded-[16px] p-5 sm:p-8 ${tools[service.slug].panels.length === 1 ? "lg:col-span-2" : ""}`}>{panel}</div>
            ))}
          </div>
          {service.slug === "app-development" && (
            <div className="mt-6">
              <TextLink href="/our-approach">See how we hand a store over to its owner</TextLink>
            </div>
          )}
        </Section>
      )}

      {service.slug === "app-development" && <IllustratedExamples story="app" />}
      <Section tone="white" labelledBy="included-heading">
        <SectionHeader id="included-heading" eyebrow="The package" title="What's included — and who it's for" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-medium text-white/53">Included</p>
            <CheckList items={service.included} columns={2} />
          </div>
          <div>
            <p className="mb-3 text-xs font-medium text-white/53">Ideal for</p>
            <CheckList items={service.idealFor} />
          </div>
        </div>
      </Section>

      <Section tone="green" labelledBy="process-heading">
        <SectionHeader id="process-heading" tone="green" eyebrow="How it works" title="From first call to results" />
        <div className="mt-10 md:mt-14">
          <Steps tone="green" steps={service.steps.map((step) => ({ title: step.title, text: step.description }))} />
        </div>
      </Section>

      <Section tone="cream" labelledBy="details-heading">
        <SectionHeader id="details-heading" eyebrow="The details" title="What we actually do" />
        <div className="mt-10 border-t border-white/[0.08] md:mt-14">
          {service.sections.map((section) => (
            <div key={section.id} id={section.id} className="grid scroll-mt-24 gap-3 border-b border-white/[0.08] py-8 md:py-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
              <h3 className="text-2xl font-semibold tracking-[-.035em]">{section.heading}</h3>
              <div className="space-y-4 leading-7 text-white/73">
                {section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mint" id="pricing" labelledBy="cost-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow tone="mint">Pricing</Eyebrow>
            <h2 id="cost-heading" className="mt-3 font-sans text-[32px] font-semibold leading-[1.05] tracking-[-.045em] sm:text-5xl">What it costs</h2>
            <div className="mt-6 space-y-4 leading-7 text-white/88">
              {service.cost.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            </div>
            <p className="mt-6 rounded-[16px] bg-white/[0.06] px-4 py-3 text-sm leading-6 text-white/83">{service.cost.note}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-6">
              <TextLink href="/pricing" tone="mint">See partnership pricing</TextLink>
              <TextLink href="/profit-share-handbook" tone="mint">How performance deals work</TextLink>
            </div>
          </div>
          <div className="space-y-10">
            <FactRows tone="mint" title="Price guide" rows={service.cost.rows} />
            <div>
              <p className="mb-3 text-xs font-medium text-[#0b1f10]">What affects the price</p>
              <CheckList tone="mint" items={service.priceFactors} />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="cream" labelledBy="why-heading">
        <SectionHeader id="why-heading" eyebrow="Why Jadeed" title="Why local businesses choose us" />
        <div className="mt-10 md:mt-14">
          <FeatureGrid numbered items={service.whyChoose.map((item) => ({ title: item.title, text: item.description }))} />
        </div>
      </Section>

      {hasAlphaProof && <AlphaProof />}

      <Section tone="white" labelledBy="takeaways-heading">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>In short</Eyebrow>
            <h2 id="takeaways-heading" className="mt-3 font-sans text-[32px] font-semibold leading-[1.05] tracking-[-.045em] sm:text-4xl">Key takeaways</h2>
          </div>
          <CheckList items={service.keyTakeaways} />
        </div>
      </Section>

      {(serviceArt[service.slug] ?? []).map((set, i) => <ArtGrid key={set.id} set={set} tone={i % 2 ? "sage" : "white"} />)}
      <CardSection tone="sage" kicker="At a glance" title="How this works with us." cards={serviceCards[service.slug] ?? [8, 26, 50]} />
      <FaqSection items={service.faqs} />

      {reading.length > 0 && (
        <Section tone="white" labelledBy="reading-heading">
          <SectionHeader id="reading-heading" eyebrow="Further reading" title="Go deeper before you decide" />
          <div className="mt-10">
            <LinkRows columns={2} items={reading} />
          </div>
        </Section>
      )}

      <Section tone="mint" labelledBy="more-services-heading">
        <SectionHeader id="more-services-heading" tone="mint" eyebrow="More services" title="Works even better with" />
        <div className="mt-10">
          <FeatureGrid
            tone="mint"
            items={others.map((other) => ({ icon: other.icon, title: other.title, text: other.summary, href: `/services/${other.slug}`, linkLabel: "Explore" }))}
          />
        </div>
      </Section>
    </>
  );
}
