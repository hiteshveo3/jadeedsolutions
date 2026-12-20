import Link from "next/link";
import Image from "next/image";
import { ArticleChart } from "@/components/longform/ArticleChart";
import { HugeiconsIcon, ArrowRightIcon, CheckIcon, ClockIcon, SparklesIcon } from "@/components/icons";
import { InlineMarkdown } from "@/components/longform/Markdown";
import { LocalSeoAuditCalculator } from "@/components/blog/LocalSeoAuditCalculator";
import { InteractiveRoadmap } from "@/components/blog/InteractiveRoadmap";
import { ArchitectureVisualizer } from "@/components/blog/ArchitectureVisualizer";
import { KeywordClusterExplorer } from "@/components/blog/KeywordClusterExplorer";
import { CoreWebVitalsMeter } from "@/components/blog/CoreWebVitalsMeter";
import { MythVsRealityCard } from "@/components/blog/MythVsRealityCard";
import { formatDate, slugify, type ContentBlock } from "@/lib/blog";

const body = "text-[17px] leading-[1.75] text-white/[0.84]";

/** Renders lib/blog.ts content blocks in the long-form reading style. Headings get ids for the contents list. */
export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="[&>*+*]:mt-6 [&>h2+*]:mt-5">
      {blocks.map((block, i) => (
        <Block key={i} block={block} first={i === 0} />
      ))}
    </div>
  );
}

function Block({ block, first }: { block: ContentBlock; first: boolean }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 id={slugify(block.text)} className={`scroll-mt-28 text-balance text-[26px] font-semibold leading-[1.15] tracking-[-.03em] text-white sm:text-[30px] ${first ? "" : "!mt-14 border-t border-white/[0.08] pt-12"}`}>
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
      return (
        <aside aria-label="Short answer" className="rounded-[22px] border border-white/[0.08] bg-white/[0.06] p-6 sm:p-7">
          <h3 className="text-xl font-semibold text-white">{block.question}</h3>
          <p className={`mt-3 ${body}`}><InlineMarkdown>{block.answer}</InlineMarkdown></p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-white/[0.84] marker:text-[#BEF70A]">
            {block.points.map((point, i) => <li key={i}><InlineMarkdown>{point}</InlineMarkdown></li>)}
          </ul>
        </aside>
      );

    case "stats":
      return (
        <ul aria-label="Key numbers" className="grid gap-4 sm:grid-cols-3">
          {block.items.map((item) => {
            const detail = (
              <>
                <span className="block text-3xl font-semibold tracking-tight text-[#BEF70A]">{item.value}</span>
                <span className="mt-2 block text-sm text-white/80">{item.label}</span>
              </>
            );
            return (
              <li key={item.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.05]">
                {item.href ? <a href={item.href} className="block h-full rounded-2xl p-5 hover:bg-white/[0.06]">{detail}</a> : <div className="p-5">{detail}</div>}
              </li>
            );
          })}
        </ul>
      );

    case "figure":
      return (
        <figure id={`fig-${block.n}`} aria-labelledby={`fig-${block.n}-title`} className="!my-10 scroll-mt-28 border-y border-white/10 py-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#BEF70A]">Figure {block.n}</p>
          <h3 id={`fig-${block.n}-title`} className="mt-2 text-[22px] font-semibold leading-tight text-white">{block.title}</h3>
          {block.takeaway && <p className="mt-2 text-base leading-7 text-white/80">{block.takeaway}</p>}
          <div className="my-6"><ArticleChart chart={block.chart} /></div>
          <details className="mb-3">
            <summary className="w-fit cursor-pointer py-2 text-sm font-semibold text-[#BEF70A]">View data table</summary>
            <Block block={{ type: "table", ...block.table }} first={false} />
          </details>
          <figcaption className="text-sm leading-6 text-white/70"><InlineMarkdown>{block.source}</InlineMarkdown></figcaption>
        </figure>
      );

    case "sources":
      return (
        <div>
          <p className="text-[15px] leading-6 text-white/75">
            {block.note && <>{block.note} </>}Sources reviewed <time dateTime={block.reviewed}>{formatDate(block.reviewed)}</time>.
          </p>
          <ol className="mt-5 divide-y divide-white/10 border-y border-white/10">
            {block.items.map((item, i) => (
              <li key={i} id={`ref-${i + 1}`} className="flex scroll-mt-28 gap-4 py-4 target:bg-white/[0.08]">
                <span className="w-6 shrink-0 text-[#BEF70A]">{i + 1}</span>
                <div className="min-w-0 text-base leading-6 text-white/[0.84] [overflow-wrap:anywhere]">
                  {item.title}
                  <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-6">
                    {item.links.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="font-semibold text-[#BEF70A] underline underline-offset-4">
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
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
              <span className="mt-[7px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#BEF70A] text-[#0B1F12]" aria-hidden="true"><HugeiconsIcon icon={CheckIcon} size={12} strokeWidth={2.6} /></span>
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
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#BEF70A] text-xs font-bold text-[#0B1F12]" aria-hidden="true">{i + 1}</span>
              <span><InlineMarkdown>{item}</InlineMarkdown></span>
            </li>
          ))}
        </ol>
      );

    case "quote":
      return (
        <blockquote className="relative pl-9 before:absolute before:left-0 before:-top-1 before:font-display before:text-[46px] before:leading-none before:text-[#BEF70A] before:content-['“'] py-1 text-[21px] font-medium leading-[1.45] tracking-[-.015em] text-white">
          <InlineMarkdown>{block.text}</InlineMarkdown>
        </blockquote>
      );

    case "callout":
      return (
        <aside className="rounded-[22px] border border-white/[0.08] bg-white/[0.06] p-6 sm:p-7">
          <p className="flex items-center gap-2 text-sm font-bold">
            <HugeiconsIcon icon={ClockIcon} size={20} className="text-[#BEF70A]" />
            {block.title && block.title !== "Key takeaways" ? block.title : "In 30 seconds"}
          </p>
          <ol className="mt-5 space-y-4 text-[16px] leading-7 text-white/[0.84]">
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-4">
                <span className="w-5 shrink-0 text-[26px] font-semibold leading-7 tracking-[-.04em] text-[#BEF70A]" aria-hidden="true">{i + 1}</span>
                <span><InlineMarkdown>{item}</InlineMarkdown></span>
              </li>
            ))}
          </ol>
        </aside>
      );

    case "image":
      return (
        <figure>
          {block.src.startsWith("/") && block.width && block.height ? (
            <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(min-width: 800px) 760px, 100vw" className="h-auto w-full rounded-2xl border border-white/[0.08]" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={block.src} alt={block.alt} loading="lazy" width={block.width} height={block.height} className="h-auto w-full rounded-2xl border border-white/[0.08]" />
          )}
          {block.caption && <figcaption className="mt-2.5 text-sm text-white/70"><InlineMarkdown>{block.caption}</InlineMarkdown></figcaption>}
        </figure>
      );

    case "image-pair":
      return (
        <div className="grid items-start gap-4 sm:grid-cols-2">
          {block.images.map((image) => (
            <a key={image.src} href={image.src} className="block rounded-2xl focus-visible:outline-offset-4">
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 800px) 372px, (min-width: 640px) 48vw, 100vw" className="h-auto w-full rounded-2xl border border-white/[0.08]" />
            </a>
          ))}
        </div>
      );

    case "table": {
      const table = (
        <div className="jt-wrap">
          <table className={block.headers.length > 3 ? "jt min-w-[520px]" : "jt [&_thead_th]:whitespace-normal"}>
            <thead>
              <tr>
                {block.headers.map((header, i) => (
                  <th key={i} scope="col">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row"><InlineMarkdown>{cell}</InlineMarkdown></th>
                    ) : (
                      <td key={c}><InlineMarkdown>{cell}</InlineMarkdown></td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      if (!block.caption) return table;
      return (
        <figure>
          {table}
          <figcaption className="mt-2.5 text-sm leading-6 text-white/70"><InlineMarkdown>{block.caption}</InlineMarkdown></figcaption>
        </figure>
      );
    }

    case "code":
      return (
        <div className="overflow-hidden rounded-2xl bg-white/[0.05]">
          {block.language && <div className="border-b border-white/[0.08] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white/50">{block.language}</div>}
          <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-[#e8f3ee]">
            <code>{block.code}</code>
          </pre>
        </div>
      );

    case "cta":
      return (
        <div className="rounded-[22px] border border-white/[0.08] bg-white/[0.06] p-6 text-white sm:p-7">
          <p className="hand text-[24px] leading-none text-[#BEF70A]">psst — we can do this for you</p>
          <div className="mt-4 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex gap-4">
              <HugeiconsIcon icon={SparklesIcon} size={36} className="text-[#BEF70A]" />
              <div>
                <p className="text-lg font-semibold tracking-[-.02em]">{block.title}</p>
                {block.text && <p className="mt-1 text-sm leading-6 text-white/75">{block.text}</p>}
              </div>
            </div>
            <Link href={block.href} className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-[#BEF70A] pl-6 pr-1.5 text-sm font-bold text-[#0B1F12] transition-colors hover:bg-[#ABDE09]">
              {block.label}
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0B1F12] text-[#BEF70A] transition-transform duration-300 group-hover:-rotate-45"><HugeiconsIcon icon={ArrowRightIcon} size={16} /></span>
            </Link>
          </div>
        </div>
      );

    case "dialogue":
      return (
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.05]">
          {block.title && (
            <div className="border-b border-white/[0.08] bg-transparent px-5 py-3.5">
              <p className="text-xs font-extrabold uppercase tracking-[.14em] text-[#BEF70A]">Conversation</p>
              <p className="mt-1 text-base font-semibold">{block.title}</p>
            </div>
          )}
          <div className="space-y-4 p-4 sm:p-5">
            {block.turns.map((turn, i) => {
              const us = turn.speaker === "us";
              return (
                <div key={i} className={`flex ${us ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[92%] rounded-2xl px-4 py-3 sm:max-w-[85%] ${us ? "rounded-br-md bg-white/[0.05] text-white" : "rounded-bl-md border border-white/[0.08] bg-white/[0.05] text-white"}`}>
                    <p className={`text-[11px] font-bold uppercase tracking-wider ${us ? "text-[#BEF70A]" : "text-white/58"}`}>
                      {turn.name} <span className="font-medium opacity-80">· {us ? "Jadeed" : "Client"}</span>
                    </p>
                    {turn.text.split("\n\n").map((para, pi) => (
                      <p key={pi} className={`mt-1.5 whitespace-pre-line text-[15px] leading-relaxed ${us ? "text-white [&_a]:text-[#BEF70A]" : "text-white/83"}`}>
                        <InlineMarkdown>{para}</InlineMarkdown>
                      </p>
                    ))}
                    {turn.bullets && turn.bullets.length > 0 && (
                      <ul className="mt-2 space-y-1.5">
                        {turn.bullets.map((item, bi) => (
                          <li key={bi} className={`flex gap-2 text-sm leading-snug ${us ? "text-white/95" : "text-white/83"}`}>
                            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${us ? "bg-[#BEF70A]" : "bg-white/40"}`} aria-hidden="true" />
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
    default:
      return null;
  }
}
