import type { Metadata } from "next";
import Link from "next/link";
import { HeroBackground } from "@/components/HeroBackground";
import { CTASection } from "@/components/CTASection";
import { BlogArchiveExplorer } from "@/components/blog/BlogArchiveExplorer";
import { getArchiveByDate, getArchiveStats, formatDate, type Post } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog Archive by Date — Timeline, Calendar & Search",
  description:
    "Advanced blog archive: search and filter Jadeed Solutions articles by year, month and topic. Timeline, calendar heatmap and list views.",
};

// Only pass listing fields to the interactive archive, without article bodies.
function archiveCard({ slug, title, category, cover, excerpt, date, readingTime, authorSlug }: Post) {
  return { slug, title, category, cover, excerpt, date, dateLabel: formatDate(date), readingTime, authorSlug };
}

export default function BlogArchiveIndexPage() {
  const archive = getArchiveByDate().map((year) => ({
    ...year,
    months: year.months.map((month) => ({ ...month, posts: month.posts.map(archiveCard) })),
  }));
  const stats = getArchiveStats();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-transparent pb-10 pt-32">
        <HeroBackground />
        <div className="container relative z-10 max-w-5xl">
          <nav className="text-xs text-white/62">
            <Link href="/blog" className="hover:text-[#BEF70A]">
              Blog
            </Link>
            <span className="mx-1.5">/</span>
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
              className="shrink-0 text-sm font-semibold text-[#BEF70A] hover:underline"
            >
              ← Back to blog
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-transparent py-10 md:py-14">
        <div className="container max-w-5xl">
          <BlogArchiveExplorer archive={archive} stats={{ ...stats, latest: archive[0]?.months[0]?.posts[0] }} />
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
