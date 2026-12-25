import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { HeroBackground } from "@/components/HeroBackground";
import { CTASection } from "@/components/CTASection";
import { BlogArchiveExplorer } from "@/components/blog/BlogArchiveExplorer";
import { getArchiveByDate, getArchiveStats } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog archive by date",
  description:
    "Search and filter every Jadeed Solutions article by year, month and topic, with timeline, calendar and list views.",
  alternates: { canonical: `${siteConfig.url}/blog/archive` },
};

export default function BlogArchiveIndexPage() {
  const archive = getArchiveByDate();
  const stats = getArchiveStats();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-transparent pb-10 pt-32">
        <HeroBackground />
        <div className="container relative z-10 max-w-5xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1 text-sm text-white/62">
            <Link href="/blog" className="inline-flex min-h-11 items-center px-1.5 hover:text-[#0b1f10]">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">Archive</span>
          </nav>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Archive by date
              </h1>
              <p className="mt-3 text-base leading-relaxed text-white/72 md:text-lg">
                Explore every article in a timeline, month heatmap or searchable
                list — jump by year, filter by topic, expand months for previews.
              </p>
            </div>
            <Link
              href="/blog"
              className="shrink-0 text-sm font-semibold text-[#0b1f10] hover:underline"
            >
              ← Back to blog
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-transparent py-10 md:py-14">
        <div className="container max-w-5xl">
          <BlogArchiveExplorer archive={archive} stats={stats} />
        </div>
      </section>

      <CTASection
        title="Can’t find what you need?"
        description="WhatsApp us your topic — or browse the full blog feed."
        secondaryLabel="All posts"
        secondaryHref="/blog"
      />
    </>
  );
}
