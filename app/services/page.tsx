import { FilmButton } from "@/components/films/FilmButton";
import { CardSection } from "@/components/cards/CardSection";
import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon, HandshakeIcon, WebsiteIcon } from "@/components/icons";
import { services as applyServices } from "@/components/apply/catalog";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { AlphaProof } from "@/components/site/AlphaProof";
import { EditorialImage } from "@/components/site/EditorialImage";
import {
  ButtonLink,
  CheckList,
  FactRows,
  FaqSection,
  FeatureGrid,
  JsonLd,
  PageHero,
  Section,
  SectionHeader,
  Steps,
} from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Services: websites, SEO, apps and ads",
  description:
    "Local SEO, conversion websites, apps and Google Ads built as one system for service businesses, inside a revenue-linked Growth Partnership.",
  alternates: { canonical: `${siteConfig.url}/services` },
};

const flow = [
  { title: "Get found", text: "Local SEO and your Google Business Profile put you in front of people already searching for your service in your area." },
  { title: "Turn visits into enquiries", text: "A fast, mobile-first website with clear services, real proof and one-tap call or WhatsApp buttons." },
  { title: "Add demand when you need it", text: "Google Ads fill quiet weeks while organic visibility compounds. You fund the ad spend; we manage the campaigns." },
  { title: "Keep customers coming back", text: "Apps and simple automation for bookings, reminders and repeat work — only when your operation actually needs it." },
];

/** Editorial illustration for each service row (website palette). */
const serviceArt: Record<string, string> = {
  seo: "seo",
  "web-development": "website-design",
  "app-development": "smartphone",
  "digital-advertising": "google-ads",
};

const faqs = [
  { question: "Can I buy just one service?", answer: "Yes. SEO, websites, apps and Google Ads are all sold as separate packages. You only combine them if it makes sense for your business." },
  { question: "What does the Growth Partnership include?", answer: "Website, SEO, campaigns, software and reporting as agreed. Small and new businesses pay up to 10% of eligible revenue, larger ones 5%, on a 12-month initial term." },
  { question: "How quickly will I see results?", answer: "Ads can bring enquiries within days and websites launch in 1–3 weeks. SEO usually shows meaningful movement in 3–6 months, which is why the partnership runs for 12 months." },
  { question: "Do you work outside the UK and USA?", answer: "Yes. Most clients are in the UK and USA, and we also work with businesses in the UAE, Pakistan and other markets — all delivered remotely." },
];

export default function ServicesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Jadeed Solutions services",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${siteConfig.url}/services/${service.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Services"
        title={<>Four services.<span className="block text-[#0b1f10]">One system for booked jobs.</span></>}
        lead="Local SEO, conversion websites, mobile apps and Google Ads for local service businesses. We run them together in one Growth Partnership."
        actions={
          <>
            <ButtonLink href="/contact">Apply for partnership</ButtonLink>
            <ButtonLink href="/pricing" variant="outlineLight">See pricing</ButtonLink>
            <FilmButton film="services" />
          </>
        }
        aside={
          <FactRows
            title="How each is priced"
            rows={[
              ...services.map((service) => ({ label: service.title, value: service.atAGlance[0]?.value ?? service.priceLabel })),
              { label: "Growth Partnership", value: "up to 10% of eligible revenue" },
            ]}
          />
        }
      />

      <Section tone="cream" labelledBy="services-heading">
        <SectionHeader
          id="services-heading"
          eyebrow="What we do"
          title="Pick one service, or connect all four."
          lead="Every service is built around the same goal: more calls, quote requests and booked jobs from people already looking for what you do."
        />
        <div className="mt-10 border-t border-white/[0.08] md:mt-14">
          {services.map((service, index) => (
            <article key={service.slug} id={service.slug} className="scroll-mt-24 grid gap-8 border-b border-white/[0.08] py-10 md:py-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
              <div>
                <p className="mt-5 text-xs font-medium text-[#0b1f10]"><span className="text-[#5a6156]">{String(index + 1).padStart(2, "0")} · </span>{service.category}</p>
                <h3 className="mt-2 font-sans text-[28px] font-semibold leading-[1.05] tracking-[-.04em] sm:text-4xl">
                  <Link href={`/services/${service.slug}`} className="transition-colors hover:text-[#0b1f10]">{service.title}</Link>
                </h3>
                <p className="mt-4 max-w-md leading-7 text-white/73">{service.description}</p>
                <p className="mt-5 text-sm font-semibold text-[#0b1f10]">{service.priceLabel}</p>
                <div className="mt-7">
                  <ButtonLink href={`/services/${service.slug}`} variant="green">See the full service</ButtonLink>
                </div>
              </div>
              <div>
                <div className="mb-6 flex justify-center rounded-[14px] bg-[#f4f6ef] py-4">
                  <EditorialImage name={serviceArt[service.slug] ?? "website-design"} size={192} className="h-48 w-48" />
                </div>
                <p className="mb-3 text-xs font-medium text-white/53">What&apos;s included</p>
                <CheckList items={service.included.slice(0, 6)} columns={2} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="green" labelledBy="flow-heading">
        <SectionHeader
          id="flow-heading"
          tone="green"
          eyebrow="One connected system"
          title="How the services work together"
          lead="Standalone tactics produce disconnected results. Connected, each part makes the next one work harder."
        />
        <div className="mt-10 md:mt-14">
          <Steps steps={flow} tone="green" />
        </div>
      </Section>

      <AlphaProof />

      <Section tone="mint" labelledBy="pricing-heading">
        <SectionHeader
          id="pricing-heading"
          tone="mint"
          eyebrow="Pricing"
          title="Two ways to pay"
          lead="Run everything as one Growth Partnership, paid from the revenue it helps bring in, or pay a fixed price for one service or a software build."
        />
        <div className="mt-10">
          <FeatureGrid
            tone="mint"
            columns={3}
            items={[
              /* brief F13: both ways to pay are shown, with the same names and prices as the application form */
              { icon: HandshakeIcon, title: "Growth Partnership", text: "Website, SEO and ad management for up to 10% of eligible collected revenue (5% for larger businesses), no setup or monthly fee, on a 12-month initial term.", href: "/#estimator", linkLabel: "Work out your numbers" },
              { icon: WebsiteIcon, title: applyServices.package.name, text: `A website, local SEO or an ad campaign as a separate fixed-price project, with no ongoing share. ${applyServices.package.price}.`, href: "/apply?service=package", linkLabel: "Get a fixed quote" },
              { icon: AppIcon, title: applyServices.software.name, text: `An app, booking system or team tool built at a fixed price. ${applyServices.software.price}.`, href: "/apply?service=software", linkLabel: "Get a software quote" },
            ]}
          />
        </div>
      </Section>

      <CardSection tone="sage" kicker="One system" title="Every service, connected." cards={[9, 37, 25]} />
      <FaqSection items={faqs} />
    </>
  );
}
