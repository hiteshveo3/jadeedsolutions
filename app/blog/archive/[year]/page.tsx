import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroBackground } from "@/components/HeroBackground";
import {
  archiveYearParams,
  formatDate,
  formatMonthLabel,
  getArchiveByDate,
  getPostsByYear,
} from "@/lib/blog";
import { CategoryTile } from "@/components/blog/CategoryTile";
import { HugeiconsIcon, ArrowRightIcon, CalendarIcon } from "@/components/icons";

export function generateStaticParams() {
  return archiveYearParams();
}

export async function generateMetadata(props: { params: Promise<{ year: string }> }): Promise<Metadata> {
  const params = await props.params;
  return {
    title: `Blog Archive · ${params.year}`,
    description: `Jadeed Solutions blog posts published in ${params.year}, by month, with a short preview of each article on SEO, websites and growth.`,
    alternates: { canonical: `${siteConfig.url}/blog/archive/${params.year}` },
  };
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default async function BlogYearArchivePage(props: { params: Promise<{ year: string }> }) {
  const params = await props.params;
  const items = getPostsByYear(params.year);
  if (items.length === 0) notFound();

  const yearGroup = getArchiveByDate().find((y) => y.year === params.year);
  if (!yearGroup) notFound();

  const max = Math.max(1, ...yearGroup.monthCounts);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-transparent pb-12 pt-32">
        <HeroBackground />
        <div className="container relative z-10 max-w-5xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1 text-sm text-white/62">
            <Link href="/blog" className="inline-flex min-h-11 items-center px-1.5 hover:text-[#0b1f10]">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog/archive" className="inline-flex min-h-11 items-center px-1.5 hover:text-[#0b1f10]">
              Archive
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">{params.year}</span>
          </nav>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
                {params.year}
              </h1>
              <p className="mt-2 text-white/72">
                {items.length} article{items.length === 1 ? "" : "s"} · jump to
                any month below
              </p>
            </div>
            <div className="flex items-end gap-1.5" aria-hidden>
              {yearGroup.monthCounts.map((c, i) => (
                <div
                  key={i}
                  className={`w-3 rounded-sm ${c ? "bg-white/[0.05]" : "bg-white/15"}`}
                  style={{ height: c ? 12 + (c / max) * 36 : 8 }}
                  title={`${MONTH_NAMES[i]}: ${c}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12">
            {MONTH_NAMES.map((name, i) => {
              const month = String(i + 1).padStart(2, "0");
              const count = yearGroup.monthCounts[i];
              if (!count) {
                return (
                  <div
                    key={name}
                    className="rounded-xl border border-dashed border-white/[0.08] bg-white/[0.05] px-2 py-3 text-center text-white/70"
                  >
                    <p className="text-[10px] font-semibold">{name}</p>
                    <p className="text-sm">—</p>
                  </div>
                );
              }
              return (
                <a
                  key={name}
                  href={`#month-${month}`}
                  className="rounded-xl bg-white/[0.07] px-2 py-3 text-center transition-colors hover:bg-white/[0.09] hover:text-white"
                >
                  <p className="text-[10px] font-semibold">{name}</p>
                  <p className="font-display text-lg font-semibold">{count}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-transparent py-12 md:py-16">
        <div className="container max-w-5xl space-y-12">
          {yearGroup.months.map((m) => (
            <div key={m.key} id={`month-${m.month}`} className="scroll-mt-28">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.05] text-white">
                    <HugeiconsIcon icon={CalendarIcon} size={18} />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-white">
                      {formatMonthLabel(m.year, m.month)}
                    </h2>
                    <p className="text-xs text-white/62">
                      {m.count} article{m.count === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>
                <Link
                  href={m.href}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#0b1f10]"
                >
                  Month page
                  <HugeiconsIcon icon={ArrowRightIcon} size={14} />
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {m.posts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group overflow-hidden rounded-2xl bg-white/[0.05]"
                  >
                    <div className={`relative bg-transparent ${p.archiveCovers ? "aspect-[3/2]" : "aspect-[16/9]"}`}>
                      <CategoryTile cover={p.archiveCovers?.year ?? p.cover} category={p.category} readingTime={p.readingTime} fill />
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-semibold text-[#0b1f10]">
                        {p.category}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white group-hover:text-[#0b1f10]">
                        {p.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-white/72">
                        {p.excerpt}
                      </p>
                      <p className="mt-3 text-xs text-white/62">
                        {formatDate(p.date)} · {p.readingTime}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
