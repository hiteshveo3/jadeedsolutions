import { JustShineProof } from "@/components/site/ClientEvidence";
import { IndustryPhotos } from "@/components/site/IndustryPhotos";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { HugeiconsIcon, SearchIcon } from "@/components/icons";
import { PaintedBanner, bannerButton, bannerButtonGhost } from "@/components/site/PaintedBanner";
import { allNicheCityParams, getNicheCity, nicheCities } from "@/lib/niches";
import { cta, siteConfig } from "@/lib/site";
import { AlphaProof } from "@/components/site/AlphaProof";
import { StreetMap } from "@/components/site/Art";
import { AreaCheck } from "@/components/jadeed/terms";
import { cityApplicationHref } from "@/components/apply/cityLink";
import {
  FactRows,
  FaqSection,
  FeatureGrid,
  LinkRows,
  Breadcrumbs,
  Section,
  SectionHeader,
  Steps,
} from "@/components/site/ui";

export function generateStaticParams() {
  return allNicheCityParams();
}

export const dynamicParams = false;

/**
 * City pages share most of their content with the parent industry page, so they are
 * kept out of the index (and the sitemap) until each has genuine local proof —
 * see Google's guidance on doorway pages.
 */
export async function generateMetadata(props: { params: Promise<{ slug: string; city: string }> }): Promise<Metadata> {
  const params = await props.params;
  const data = getNicheCity(params.slug, params.city);
  if (!data) return {};
  const title = `${data.niche.navLabel} SEO & Websites in ${data.city.name}`;
  const description = `SEO, Google Maps visibility and conversion-focused websites for ${data.niche.tradePlural} in ${data.city.name}. Run as a Growth Partnership: up to 10% of eligible revenue.`;
  const url = `${siteConfig.url}/industries/${params.slug}/${params.city}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url }, robots: { index: false, follow: true } };
}

export default async function IndustryCityPage(props: { params: Promise<{ slug: string; city: string }> }) {
  const params = await props.params;
  const data = getNicheCity(params.slug, params.city);
  if (!data) notFound();
  const { niche, city } = data;

  const nearby = nicheCities(niche)
    .filter((other) => other.country === city.country && other.slug !== city.slug)
    .slice(0, 12);

  const link = { nicheSlug: niche.slug, country: city.country, citySlug: city.slug };

  return (
    <>
      {/* Painted banner hero (19 Dec 2026, approved): area motif, street + map. */}
      <div className="container max-w-[1200px] pb-10 pt-6 sm:pb-14 sm:pt-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Industries", href: "/industries" },
            { label: niche.navLabel, href: `/industries/${niche.slug}` },
            { label: city.name },
          ]}
        />
        <PaintedBanner
          motif="area"
          eyebrow={`${niche.navLabel} · ${city.name}`}
          title={`More ${niche.tradeLabel} jobs from Google in ${city.name}`}
          lead={`Show up when ${city.name} customers search, and turn those searches into booked jobs.`}
          actions={
            <>
              <Link href={cityApplicationHref(link)} className={bannerButton}>Apply for a partnership</Link>
              <a href="#area-heading" className={bannerButtonGhost}>{cta.area}</a>
            </>
          }
        />
        {/* The longer local note sits under the banner so the banner stays short on phones. */}
        <div className="mx-auto mt-8 max-w-[640px]">
          <p className="mb-6 text-[17px] leading-[1.6] text-[#4a544a]">{city.angle}</p>
          <p className="mb-6 text-[15px] text-[#4a544a]">Applying takes a quick sign-in. Prefer to talk first? <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="font-semibold text-[#0b1f10] underline underline-offset-4">Message us on WhatsApp</a>.</p>
          <FactRows
            title={`In ${city.name}`}
            rows={[
              { label: "Market", value: `${city.region ? `${city.region}, ` : ""}${city.country}` },
              { label: "Model", value: "Growth Partnership" },
              { label: "Share", value: "Up to 10% of eligible revenue" },
              { label: "We work", value: "Remotely, from Narowal" },
            ]}
          />
        </div>
      </div>

      <IndustryPhotos slug={niche.slug} />
      <Section tone="cream" labelledBy="searches-heading">
        <SectionHeader id="searches-heading" eyebrow="Local demand" title={`What customers in ${city.name} type into Google`} lead={city.marketNote} />
        <ul className="mt-10 grid border-t border-white/[0.08] md:grid-cols-2 md:gap-x-10">
          {city.exampleQueries.map((query) => (
            <li key={query} className="flex items-center gap-4 border-b border-white/[0.08] py-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-[#0b1f10]">
                <HugeiconsIcon icon={SearchIcon} size={18} />
              </span>
              <span className="text-lg font-semibold tracking-[-.02em]">“{query}”</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="expertise-heading">
        <SectionHeader id="expertise-heading" eyebrow="What we do" title={`How we help ${niche.tradePlural} in ${city.name}`} />
        <div className="mt-10 md:mt-14">
          <FeatureGrid columns={4} numbered items={niche.expertise} />
        </div>
      </Section>

      <Section tone="green" labelledBy="method-heading">
        <SectionHeader id="method-heading" tone="green" eyebrow="Our method" title="From first call to booked jobs" />
        <div className="mt-10 md:mt-14">
          <Steps tone="green" steps={niche.methodology} />
        </div>
      </Section>

      {/* Idea 064 B — is your area still open? Territory per lib/partnership.ts. */}
      <Section tone="cream" labelledBy="area-heading">
        <h2 id="area-heading" tabIndex={-1} className="sr-only scroll-mt-28">Territory availability in {city.name}</h2>
        <div className="grid items-center gap-8 rounded-[18px] border border-white/[0.08] bg-white/[0.04] p-6 sm:p-10 lg:grid-cols-[1.1fr_.9fr]">
          <AreaCheck trade={niche.tradePlural} placeholder={`An area in or near ${city.name}`} link={link} />
          <div className="overflow-hidden rounded-[16px] border border-white/[0.08]">
            <StreetMap me rings h={260} />
          </div>
        </div>
      </Section>

      {niche.relatedCaseStudy === "alpha-movers" && <AlphaProof note={niche.slug === "seo-for-uk-removals" ? undefined : `An example from another trade: a London removals company, not a ${niche.tradeLabel} client.`} />}
      {niche.relatedCaseStudy === "just-shine" && <JustShineProof note={city.name === "Abu Dhabi" ? undefined : `Just Shine works in Abu Dhabi. It is a cleaning example, not a client in ${city.name}.`} />}

      <FaqSection items={niche.faqs} />

      <Section tone="mint" labelledBy="nearby-heading">
        <SectionHeader id="nearby-heading" tone="mint" eyebrow="More areas" title={`${niche.navLabel} in other ${city.country} cities`} />
        <div className="mt-10">
          <LinkRows
            tone="mint"
            columns={3}
            items={[
              ...nearby.map((other) => ({ href: `/industries/${niche.slug}/${other.slug}`, label: other.name, meta: other.region })),
              { href: `/industries/${niche.slug}`, label: `All ${niche.navLabel.toLowerCase()} pages` },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
