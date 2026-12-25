"use client";
/* Blog top with a painted banner and a row of topics (live on /blog since 19 Dec 2026). A coloured banner over a
   topic row was the owner's reference; the drawing is our own: search, growth and reading. */
import { ArrowLeft2, ArrowRight, ArrowRight2 } from "@/components/glyphs";
import { Spot } from "@/components/site/Spot";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BlogGrid } from "./BlogGrid";
import { BlogLead } from "./BlogLead";
import type { PostCardData } from "./PostCard";

const ic = { variant: "Linear" as const, color: "currentColor", "aria-hidden": true };
const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

/** Jadeed illustration for each blog topic (one of the 400). */
function artFor(topic: string): string {
  const t = topic.toLowerCase();
  if (t === "service business") return "business-plan";
  if (t === "conversions") return "business-growth";
  if (t.includes("app")) return "responsive-design";
  if (t.includes("local")) return "local-seo";
  if (t.includes("econom")) return "global-reach";
  if (t.includes("ads") || t.includes("market")) return "google-ads";
  if (t.includes("web")) return "website-design";
  if (t.includes("development")) return t.includes("seo") ? "website-search" : "code-editor";
  if (t.includes("seo")) return "seo";
  return "analytics";
}

/* Left: a chart grid with rising hills. Right: an article being read, a search and a place. */
function ArtLeft() {
  return (
    <svg viewBox="0 0 400 360" preserveAspectRatio="xMaxYMax slice" className="absolute bottom-0 left-0 hidden h-full w-[27%] md:block" aria-hidden="true">
      <path d="M0 62H400M0 124H400M66 0V124M132 0V124M198 0V124M264 0V124M330 0V124" stroke="#2b6b38" fill="none" />
      <rect y="124" width="400" height="236" fill="#1d5029" />
      <path d="M0 318C50 318 62 262 112 262S178 296 222 250 268 176 318 176 366 214 400 158V360H0Z" fill="#2e7d3c" />
      <path d="M0 360C60 352 84 318 140 322S214 342 262 298 340 258 400 270V360Z" fill="#a6e22e" />
      <path d="M400 0V360" stroke="#2b6b38" />
      <circle cx="318" cy="176" r="9" fill="#143c1f" stroke="#a6e22e" strokeWidth="4" />
    </svg>
  );
}
/* Phones: one clear picture of growth, drawn to size (no stretched landscape). */
function ArtMobile() {
  const bars = [46, 66, 56, 84, 76, 108];
  return (
    <svg viewBox="0 0 360 132" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-0 h-[132px] w-full md:hidden" aria-hidden="true">
      <rect x="24" y="18" width="150" height="40" rx="20" fill="#1d5029" />
      <circle cx="47" cy="37" r="7" fill="none" stroke="#a6e22e" strokeWidth="2.5" /><path d="m52 42 5 5" stroke="#a6e22e" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="68" y="33" width="84" height="8" rx="4" fill="#2e7d3c" />
      {bars.map((h, i) => <rect key={i} x={180 + i * 28} y={132 - h} width="18" height={h + 8} rx="9" fill={i === bars.length - 1 ? "#a6e22e" : "#2e7d3c"} />)}
    </svg>
  );
}
function ArtRight() {
  return (
    <svg viewBox="0 0 420 360" preserveAspectRatio="xMinYMin meet" className="absolute right-0 top-0 hidden h-full w-[27%] md:block" aria-hidden="true">
      {[[38, 0, 96], [82, 0, 178], [126, 0, 132], [170, 0, 222]].map(([x, , h]) => <g key={x}><rect x={x} y="-12" width="16" height="262" rx="8" fill="#1d5029" /><rect x={x} y={250 - h} width="16" height={h} rx="8" fill={x === 170 ? "#a6e22e" : "#2e7d3c"} /></g>)}
      <rect x="232" y="46" width="230" height="52" rx="26" fill="#1d5029" />
      <circle cx="262" cy="70" r="8" fill="none" stroke="#a6e22e" strokeWidth="2.5" /><path d="m268 76 6 6" stroke="#a6e22e" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="290" y="67" width="96" height="9" rx="4.5" fill="#2e7d3c" />
      <path d="M232 138H420M232 166H420M232 194H384M232 238H420M232 266H420M232 294H342" stroke="#2b6b38" strokeWidth="3" strokeLinecap="round" />
      <path d="M352 262s-30-25-30-48a30 30 0 0 1 60 0c0 23-30 48-30 48Z" fill="#2e7d3c" /><circle cx="352" cy="214" r="11" fill="#143c1f" />
    </svg>
  );
}

export function BlogTop({ posts, topics, lead, latest }: { posts: PostCardData[]; topics: { category: string; count: number }[]; lead: PostCardData; latest: PostCardData[] }) {
  const [pick, setPick] = useState<{ topic: string }>();
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState([true, true]);
  const measure = () => {
    const el = row.current;
    if (el) setEnds([el.scrollLeft < 4, el.scrollLeft + el.clientWidth > el.scrollWidth - 4]);
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const move = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.7, behavior: calm() ? "auto" : "smooth" });
  const choose = (topic: string) => {
    setPick({ topic });
    const h = document.getElementById("all-articles");
    h?.focus({ preventScroll: true });
    h?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      <div className="container max-w-[1200px] pb-14 pt-6 sm:pb-20 sm:pt-8">
        <header className="relative -mx-5 overflow-hidden bg-[#143c1f] text-[#f4f7ee] md:mx-0 md:rounded-[20px]">
          <ArtLeft /><ArtRight /><ArtMobile />
          <div className="relative mx-auto flex max-w-[560px] flex-col items-start px-5 pb-[156px] pt-9 text-left sm:pt-12 md:items-center md:text-center md:min-h-[360px] md:max-w-[44%] md:justify-center md:px-0 md:py-12 lg:max-w-[460px]">
            <h1 className="text-[36px] leading-[1.08] text-[#f4f7ee] [text-wrap:balance] lg:text-[46px]">Growth notes for local service businesses</h1>
            <p className="mt-4 max-w-[25em] text-[17px] leading-[1.5] text-[#d3dfc3] [text-wrap:balance]">Practical guides on SEO, ads, websites and apps, from real client work.</p>
            <Link href={`/blog/${lead.slug}`} className={`mt-7 inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-[#a6e22e] px-6 text-[16px] font-medium text-[#0b1f10] no-underline transition-colors hover:bg-[#b9ec52] focus-visible:outline-[#f4f7ee] ${ring}`}>Read: {lead.title} <ArrowRight size={18} {...ic} /></Link>
          </div>
        </header>

        <section aria-labelledby="topics" className="mt-12">
          <div className="flex items-center justify-between gap-4">
            <h2 id="topics" className="text-[28px] leading-[1.15] sm:text-[34px]">Browse by topic</h2>
            {!(ends[0] && ends[1]) && (
              <div className="hidden gap-3 sm:flex">
                {([[-1, "Previous topics", ArrowLeft2], [1, "More topics", ArrowRight2]] as const).map(([d, label, Ico], i) => (
                  <button key={label} type="button" aria-label={label} disabled={ends[i]} onClick={() => move(d)} className={`grid size-11 place-items-center rounded-full bg-[#e6ecdc] text-[#0b1f10] transition-colors enabled:hover:bg-[#143c1f] enabled:hover:text-[#f4f7ee] disabled:bg-[#f4f6ef] disabled:text-[#a3ad9b] focus-visible:outline-[#0b1f10] ${ring}`}><Ico size={20} {...ic} /></button>
                ))}
              </div>
            )}
          </div>
          <ul ref={row} onScroll={measure} className="-mx-5 mt-3 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-9 pt-3 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
            {topics.map(({ category, count }) => {
              return (
                <li key={category} className="w-[220px] shrink-0 snap-start sm:w-[244px]">
                  <button type="button" onClick={() => choose(category)} className={`card-lift group flex h-full w-full flex-col rounded-[16px] bg-[#e6ecdc] p-3 text-left text-[#0b1f10] focus-visible:outline-[#0b1f10] ${ring}`}>
                    <span className="flex h-[150px] w-full items-center justify-center rounded-[12px] bg-[#ffffff]"><Spot name={artFor(category)} size={128} art /></span>
                    <span className="flex w-full items-end justify-between gap-3 px-2 pb-1 pt-4">
                      <span><span className="block text-[18px] font-medium leading-[1.3]">{category}</span><span className="block text-[14px] leading-[1.4] text-[#5a6156]">{count} {count === 1 ? "article" : "articles"}</span></span>
                      <ArrowRight size={20} {...ic} className="mb-1 shrink-0 text-[#5a6156] transition-transform group-hover:translate-x-1" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mt-3"><BlogLead lead={lead} latest={latest} /></div>
      </div>

      <section aria-labelledby="all-articles" className="bg-[#f4f6ef] py-14 sm:py-20">
        <div className="container max-w-[1200px]">
          <h2 id="all-articles" tabIndex={-1} className="mb-6 scroll-mt-24 text-[30px] outline-none sm:text-[40px]">All articles</h2>
          <BlogGrid posts={posts} topics={topics.map((t) => t.category)} pick={pick} />
          <p className="mt-6 text-sm text-[#5a6156]">Looking for something older? <Link href="/blog/archive" className="font-medium text-[#0b1f10] hover:underline">Browse the archive by month</Link>.</p>
        </div>
      </section>
    </>
  );
}

/** Kept for the design-lab preview page. */
export const BlogTopPreview = BlogTop;
