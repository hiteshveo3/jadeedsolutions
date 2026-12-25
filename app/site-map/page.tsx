import type { Metadata } from "next";
import { PageHero, Section, SectionHeader, LinkRows, JsonLd } from "@/components/site/ui";
import { siteConfig } from "@/lib/site";
import { sitemapEntries, sitemapGroups } from "@/lib/sitemap-data";

const url = `${siteConfig.url.replace(/\/$/, "")}/site-map`;

export const metadata: Metadata = {
  title: "Site map",
  description: "The main pages of the Jadeed Solutions website in one list: company, services, pricing, industries, case studies, comparisons, guides, tools and the blog.",
  alternates: { canonical: url },
};

export default function SiteMapPage() {
  const entries = sitemapEntries();
  const groups = sitemapGroups(entries);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Site map",
    url,
    hasPart: entries.map((e) => ({ "@type": "WebPage", name: e.title, url: `${siteConfig.url.replace(/\/$/, "")}${e.path}` })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Site map"
        title="The main pages, in one place."
        lead={<>{entries.length} pages across the company, services, industries, proof, guides and the blog. City pages are listed on each <a href="/industries" className="underline underline-offset-4">industry page</a>. Search engines read the <a href="/sitemap.xml" className="underline underline-offset-4">XML sitemap</a>.</>}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Site map" }]}
        compact
      />
      {groups.map(({ group, items }, i) => (
        <Section key={group} tone={i % 2 === 0 ? "cream" : "white"} labelledBy={`group-${i}`}>
          <SectionHeader id={`group-${i}`} eyebrow={`${items.length} ${items.length === 1 ? "page" : "pages"}`} title={group} />
          <div className="mt-8">
            <LinkRows columns={2} items={items.map((e) => ({ href: e.path || "/", label: e.title }))} />
          </div>
        </Section>
      ))}
    </>
  );
}
