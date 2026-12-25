import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon, ArrowRightIcon, CheckIcon, ClockIcon, SparklesIcon } from "@/components/icons";
import { InlineMarkdown } from "@/components/longform/Markdown";
import { LocalSeoAuditCalculator } from "@/components/blog/LocalSeoAuditCalculator";
import { InteractiveRoadmap } from "@/components/blog/InteractiveRoadmap";
import { ArchitectureVisualizer } from "@/components/blog/ArchitectureVisualizer";
import { KeywordClusterExplorer } from "@/components/blog/KeywordClusterExplorer";
import { CoreWebVitalsMeter } from "@/components/blog/CoreWebVitalsMeter";
import { PriceCalculator } from "@/components/blog/PriceCalculator";
import { MythVsRealityCard } from "@/components/blog/MythVsRealityCard";
import { formatDate, slugify, type ContentBlock } from "@/lib/blog";
import { Screenshot } from "@/components/blog/Screenshot";
import { DataTable, Figure } from "@/components/longform/figures";

/** "https://www.sec.gov/…" → "sec.gov", shown beside each source link. */
const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

const body = "text-[17px] leading-[1.75] text-white/[0.84]";

/** Screenshot shown after the first block under a heading that starts with this text. */
const SHOTS: [string, string][] = [
  ["6. Focus on website performance", "pagespeed-insights"],
  ["9. Build location pages strategically", "google-doorways"],
  ["12. Optimize Google Business Profile", "yt-WpCeu4ezaeI"],
  ["17. Use Google Search Console", "google-search-console"],
  ["11. Use SVG and selective", "web-dev-icons"],
  ["1. Hugeicons", "hugeicons"],
  ["2. Iconsax", "iconsax"],
  ["3. Lucide", "lucide"],
  ["4. Phosphor", "phosphor"],
  ["5. Tabler", "tabler"],
  ["6. Material Symbols", "material-symbols"],
  ["8. Heroicons", "heroicons"],
  ["9. Remix", "remixicon"],
  ["10. Bootstrap", "bootstrap-icons"],
  ["2. Set up and optimise Google Business", "google-business-profile"],
  ["7. Build genuinely valuable location", "google-doorways"],
  ["13. Improve mobile speed", "google-core-web-vitals"],
  ["14. Add appropriate structured", "google-rich-results"],
  ["15. Prepare content for AI", "google-ai-features"],
  ["1. Set up measurement", "google-search-console"],
  ["3. Pass Core Web Vitals", "google-core-web-vitals"],
  ["6. Write content that matches", "google-helpful-content"],
  ["7. Strengthen your Google Business", "google-business-profile"],
  ["8. Add structured data that", "google-rich-results"],
  ["10. Prepare for AI search", "google-ai-features"],
  ["3. Get tracking right", "yt-FIV-WKNeYx8"],
  ["5. Control which searches", "google-ads-match-types"],
  ["Performance features that matter", "nextjs-images"],
];

/** Renders lib/blog.ts content blocks in the long-form reading style. Headings get ids for the contents list. */
export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="[&>*+*]:mt-6 [&>h2+*]:mt-5">
      {blocks.map((block, i) => {
        const before = blocks[i - 1];
        const shot = before?.type === "heading" ? SHOTS.find(([start]) => before.text.startsWith(start))?.[1] : undefined;
        return (
          <Fragment key={i}>
            <Block block={block} first={i === 0} />
            {shot && <Screenshot id={shot} />}
          </Fragment>
        );
      })}
    </div>
  );
}

function Block({ block, first }: { block: ContentBlock; first: boolean }) {
  switch (block.type) {
    case "heading":
      return (
        // No rule above headings (owner's "ultra simple" section heads): space alone separates sections.
        <h2 id={slugify(block.text)} className={`scroll-mt-28 text-balance text-[26px] font-semibold leading-[1.15] tracking-[-.03em] text-white sm:text-[30px] ${first ? "" : "!mt-20"}`}>
          {block.text}
        </h2>
      );

    case "subheading":
      return (
        <h3 id={slugify(block.text)} className="!mt-10 scroll-mt-28 text-[21px] font-semibold leading-snug tracking-[-.02em] text-white">
          {block.text}
        </h3>
      );

    case "paragraph":
      return <p className={body}><InlineMarkdown>{block.text}</InlineMarkdown></p>;

    case "answer":
      // Featured-snippet look: flat white card, thin rule, quiet label.
      return (
        <aside aria-label="Short answer" className="rounded-[10px] border border-[#e3e7dc] bg-[#ffffff] p-5 sm:p-6">
          <p className="text-[13px] font-medium text-[#2e7d3c]">Short answer</p>
          <p className="mt-2 font-display text-[21px] leading-snug text-[#0b1f10] sm:text-[23px]">{block.question}</p>
          <p className="mt-3 text-[17px] leading-[1.7] text-[#2f3a2f]"><InlineMarkdown>{block.answer}</InlineMarkdown></p>
          <ul className="mt-4 space-y-2 border-t border-[#e3e7dc] pt-4 text-[16px] leading-7 text-[#2f3a2f]">
            {block.points.map((point, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-[11px] h-1.5 w-1.5 shrink-0 bg-[#2e7d3c]" aria-hidden="true" />
                <span><InlineMarkdown>{point}</InlineMarkdown></span>
              </li>
            ))}
          </ul>
        </aside>
      );

    case "stats":
      return (
        <ul aria-label="Key numbers" className="grid grid-cols-3 gap-px overflow-hidden rounded-[10px] border border-[#e3e7dc] bg-[#e3e7dc]">
          {block.items.map((item) => {
            const inner = (
              <>
                <span className="font-display text-[30px] leading-none tracking-[-.02em] text-[#0b1f10] sm:text-[40px]">{item.value}</span>
                <span className="mt-2 text-[13px] leading-5 text-[#4a544a] sm:text-[14px]">{item.label}</span>
              </>
            );
            return (
              <li key={item.label} className="flex bg-[#ffffff]">
                {item.href ? (
                  <a href={item.href} className="flex w-full flex-col p-4 transition-colors hover:bg-[#f4f6ef] sm:p-5">{inner}</a>
                ) : (
                  <span className="flex w-full flex-col p-4 sm:p-5">{inner}</span>
                )}
              </li>
            );
          })}
        </ul>
      );

    case "figure":
      return <Figure {...block} />;

    case "sources":
      return (
        <div>
          <p className="text-[15px] leading-6 text-[#4a544a]">
            {block.note ? `${block.note} ` : ""}Sources reviewed <time dateTime={block.reviewed}>{formatDate(block.reviewed)}</time>.
          </p>
          <ol className="mt-5 divide-y divide-[#e3e7dc] border-y border-[#e3e7dc]">
            {block.items.map((item, i) => (
              <li key={i} id={`ref-${i + 1}`} className="flex scroll-mt-28 gap-4 py-4 target:bg-[#f4f6ef]">
                <span className="w-6 shrink-0 font-display text-[17px] leading-6 text-[#2e7d3c]">{i + 1}</span>
                <span className="min-w-0">
                  <span className="block text-[16px] leading-6 text-[#0b1f10]">{item.title}</span>
                  <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[14px] leading-6">
                    {item.links.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="group/src inline-flex min-w-0 max-w-full flex-wrap items-center gap-x-1.5 font-medium [overflow-wrap:anywhere] text-[#2e7d3c] underline-offset-4 hover:underline focus-visible:underline">
                        {link.label}
                        {link.label !== hostOf(link.url) && <span className="text-[#5a6156] no-underline">· {hostOf(link.url)}</span>}
                      </a>
                    ))}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      );

    case "list":
      return (
        <ul className={`space-y-3 ${body}`}>
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-[7px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6ecdc] text-[#0b1f10]" aria-hidden="true"><HugeiconsIcon icon={CheckIcon} size={12} strokeWidth={2.6} /></span>
              <span><InlineMarkdown>{item}</InlineMarkdown></span>
            </li>
          ))}
        </ul>
      );

    case "numbered":
      return (
        <ol className={`space-y-3.5 ${body}`}>
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3.5">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] bg-[#e6ecdc] text-xs font-medium text-[#0b1f10]" aria-hidden="true">{i + 1}</span>
              <span><InlineMarkdown>{item}</InlineMarkdown></span>
            </li>
          ))}
        </ol>
      );

    case "quote":
      return (
        <blockquote className="relative pl-9 before:absolute before:left-0 before:-top-1 before:font-display before:text-[46px] before:leading-none before:text-[#0b1f10] before:content-['“'] py-1 text-[21px] font-medium leading-[1.45] tracking-[-.015em] text-white">
          <InlineMarkdown>{block.text}</InlineMarkdown>
        </blockquote>
      );

    case "callout":
      return (
        <aside className="rounded-[10px] border border-white/[0.08] bg-white/[0.06] p-6 sm:p-7">
          <p className="flex items-center gap-2 text-sm font-medium">
            <HugeiconsIcon icon={ClockIcon} size={20} className="text-[#0b1f10]" />
            {block.title && block.title !== "Key takeaways" ? block.title : "In 30 seconds"}
          </p>
          <ol className="mt-5 space-y-4 text-[16px] leading-7 text-white/[0.84]">
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-4">
                <span className="w-5 shrink-0 text-[26px] font-medium leading-7 tracking-[-.04em] text-[#0b1f10]" aria-hidden="true">{i + 1}</span>
                <span><InlineMarkdown>{item}</InlineMarkdown></span>
              </li>
            ))}
          </ol>
        </aside>
      );

    case "image":
      return (
        <figure>
          {block.width && block.height ? (
            <Image src={block.src} alt={block.alt} width={block.width} height={block.height} unoptimized={block.src.startsWith("/blog/") && block.src.endsWith(".png")} sizes="(min-width: 900px) 780px, 100vw" className="h-auto w-full rounded-[10px] border border-white/[0.08]" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={block.src} alt={block.alt} loading="lazy" className="aspect-[16/9] w-full rounded-[10px] border border-white/[0.08] object-cover" />
          )}
          {block.caption && <figcaption className="mt-2.5 text-sm text-white/63">{block.caption}</figcaption>}
        </figure>
      );

    case "image-pair":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.images.map((image) => (
            <a key={image.src} href={image.src} className="block self-start rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              <Image {...image} unoptimized={image.src.startsWith("/blog/") && image.src.endsWith(".png")} sizes="(min-width: 900px) 380px, (min-width: 640px) 48vw, 100vw" className="h-auto w-full rounded-[10px] border border-white/[0.08]" />
            </a>
          ))}
        </div>
      );

    case "table": {
      const table = <DataTable headers={block.headers} rows={block.rows} />;
      if (!block.caption) return table;
      return (
        <figure>
          {table}
          <figcaption className="mt-2.5 text-sm leading-6 text-white/63"><InlineMarkdown>{block.caption}</InlineMarkdown></figcaption>
        </figure>
      );
    }

    case "code":
      return (
        <div className="overflow-hidden rounded-[10px] bg-white/[0.05]">
          {block.language && <div className="border-b border-white/[0.08] px-4 py-2 text-[11px] font-medium text-[#5a6156]">{block.language}</div>}
          <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-[#0b1f10]">
            <code>{block.code}</code>
          </pre>
        </div>
      );

    case "cta":
      return (
        <div className="rounded-[10px] border border-white/[0.08] bg-white/[0.06] p-6 text-white sm:p-7">
          <p className="hand text-[24px] leading-none text-[#0b1f10]">psst — we can do this for you</p>
          <div className="mt-4 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex gap-4">
              <HugeiconsIcon icon={SparklesIcon} size={36} className="text-[#0b1f10]" />
              <div>
                <p className="text-lg font-medium tracking-[-.02em]">{block.title}</p>
                {block.text && <p className="mt-1 text-sm leading-6 text-white/75">{block.text}</p>}
              </div>
            </div>
            <Link href={block.href} className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-[10px] bg-[#a6e22e] pl-6 pr-1.5 text-sm font-medium text-[#0b1f10] transition-colors hover:bg-[#98d420]">
              {block.label}
              <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#e6ecdc] text-[#0b1f10] transition-transform duration-300 group-hover:-rotate-45"><HugeiconsIcon icon={ArrowRightIcon} size={16} /></span>
            </Link>
          </div>
        </div>
      );

    case "dialogue":
      return (
        <div className="overflow-hidden rounded-[10px] border border-white/[0.08] bg-white/[0.05]">
          {block.title && (
            <div className="border-b border-white/[0.08] bg-transparent px-5 py-3.5">
              <p className="text-xs font-medium text-[#0b1f10]">Conversation</p>
              <p className="mt-1 text-base font-medium">{block.title}</p>
            </div>
          )}
          <div className="space-y-4 p-4 sm:p-5">
            {block.turns.map((turn, i) => {
              const us = turn.speaker === "us";
              return (
                <div key={i} className={`flex ${us ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[92%] rounded-2xl px-4 py-3 sm:max-w-[85%] ${us ? "rounded-br-md bg-white/[0.05] text-white" : "rounded-bl-md border border-white/[0.08] bg-white/[0.05] text-white"}`}>
                    <p className={`text-[11px] font-semibold ${us ? "text-[#0b1f10]" : "text-white/58"}`}>
                      {turn.name} <span className="font-medium opacity-80">· {us ? "Jadeed" : "Client"}</span>
                    </p>
                    {turn.text.split("\n\n").map((para, pi) => (
                      <p key={pi} className={`mt-1.5 whitespace-pre-line text-[15px] leading-relaxed ${us ? "text-white [&_a]:text-[#0b1f10]" : "text-white/83"}`}>
                        <InlineMarkdown>{para}</InlineMarkdown>
                      </p>
                    ))}
                    {turn.bullets && turn.bullets.length > 0 && (
                      <ul className="mt-2 space-y-1.5">
                        {turn.bullets.map((item, bi) => (
                          <li key={bi} className={`flex gap-2 text-sm leading-snug ${us ? "text-white/95" : "text-white/83"}`}>
                            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${us ? "bg-[#e6ecdc]" : "bg-white/40"}`} aria-hidden="true" />
                            <span><InlineMarkdown>{item}</InlineMarkdown></span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case "seo-audit":
      return <LocalSeoAuditCalculator />;
    case "interactive-roadmap":
      return <InteractiveRoadmap />;
    case "architecture-visualizer":
      return <ArchitectureVisualizer />;
    case "keyword-cluster-explorer":
      return <KeywordClusterExplorer />;
    case "core-web-vitals-meter":
      return <CoreWebVitalsMeter />;
    case "myth-vs-reality":
      return <MythVsRealityCard />;
    case "price-calculator":
      return <PriceCalculator />;
    default:
      return null;
  }
}
