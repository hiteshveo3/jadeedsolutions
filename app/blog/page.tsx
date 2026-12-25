import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon, ArrowRightIcon } from "@/components/icons";
import { BlogTop } from "@/components/blog/BlogBanner";
import { categoryCounts, formatDate, livePosts, type Post } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Blog: SEO, websites and ads for services",
  description:
    "Practical guides from Jadeed Solutions on local SEO, Google Ads, websites and apps for movers, cleaners, plumbers and trades, from real client work.",
  alternates: { canonical: `${siteConfig.url}/blog` },
};

/** The guide that opens the page: closest to what our visitors need, with our own illustration. */
const LEAD_SLUG = "recorded-lead-events-vs-actual-customers";

const card = (p: Post) => ({ slug: p.slug, title: p.title, category: p.category, readingTime: p.readingTime, cover: p.cover, date: p.date, dateLabel: formatDate(p.date) });

export default function BlogPage() {
  const sorted = [...livePosts()].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((p) => p.slug === LEAD_SLUG) ?? sorted[0];
  const rest = sorted.filter((p) => p.slug !== featured.slug);
  const counts = categoryCounts();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteConfig.url}/blog#blog`,
    name: `${siteConfig.name} Blog`,
    url: `${siteConfig.url}/blog`,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    blogPost: sorted.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${siteConfig.url}/blog/${p.slug}`, datePublished: p.date })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* Breadcrumb for Google only; the visible trail was removed (19 Dec 2026). */}
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <BlogTop
        posts={sorted.map(card)}
        topics={[...counts].sort((a, b) => b.count - a.count)}
        lead={card(featured)}
        latest={rest.slice(0, 3).map(card)}
      />

      <div className="py-14 sm:py-20">
        <div className="container max-w-[1200px]">
          <section aria-labelledby="longer-reads" className="grid gap-4 md:grid-cols-2">
            <h2 id="longer-reads" className="sr-only">Longer reads</h2>
            <Link href="/profit-share-handbook" className="group card-lift surface rounded-[16px] p-6 text-white sm:p-7">
              <p className="text-xs font-medium text-[#0b1f10]">Handbook</p>
              <p className="mt-2 text-xl font-medium tracking-[-.02em]">Profit-share partnerships: what we need before we take a percentage</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0b1f10]">Read the handbook <HugeiconsIcon icon={ArrowRightIcon} size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
            <Link href="/guides" className="group card-lift surface rounded-[16px] p-6 sm:p-7">
              <p className="text-xs font-medium text-[#0b1f10]">Guides</p>
              <p className="mt-2 text-xl font-medium tracking-[-.02em]">Growth guides for plumbers, cleaners and choosing a pricing model</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0b1f10]">Browse the guides <HugeiconsIcon icon={ArrowRightIcon} size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
