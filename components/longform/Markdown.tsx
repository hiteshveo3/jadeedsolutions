import Link from "next/link";
import type { ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { FootnoteRef } from "@/components/longform/Footnote";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

/** `2.1` → `section-2-1`; used for numbered sub-headings so they can be deep-linked. */
export function sectionId(number: number | string) {
  return `section-${String(number).replace(/\./g, "-")}`;
}

const linkClass =
  // No resting underline: deep green and medium weight mark a link; the underline returns on hover and keyboard focus.
  "font-medium text-[#2e7d3c] no-underline underline-offset-4 transition-colors hover:text-[#1f5a2c] hover:underline focus-visible:underline focus-visible:outline-none";

function MarkdownLink({ href = "", title, children }: { href?: string; title?: string; children?: ReactNode }) {
  // Footnotes: [[4]](#ref-4 "Source title||https://link") open a source card in place.
  const footnote = href.match(/^#ref-(\d+)$/);
  if (footnote) {
    const [sourceTitle, url] = (title ?? "").split("||");
    return <FootnoteRef n={footnote[1]} title={sourceTitle || undefined} url={url || undefined} />;
  }
  if (href.startsWith("/")) return <Link href={href} className={linkClass}>{children}</Link>;
  if (href.startsWith("#")) return <a href={href} className={linkClass}>{children}</a>;
  return <a href={href} target="_blank" rel="noreferrer" className={linkClass}>{children}</a>;
}

const components: Components = {
  p: ({ children }) => <p className="mt-5 text-[17px] leading-[1.75] text-white/[0.84] first:mt-0">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
  a: ({ href, title, children }) => <MarkdownLink href={href} title={title}>{children}</MarkdownLink>,
  h3: ({ children }) => {
    const text = textOf(children);
    const match = text.match(/^(\d+\.\d+)\s+(.*)$/);
    if (!match) return <h3 className="mt-12 text-[21px] font-semibold leading-snug tracking-[-.02em] text-white">{children}</h3>;
    return (
      <h3 id={sectionId(match[1])} className="mt-12 flex scroll-mt-28 gap-3 text-[21px] font-semibold leading-snug tracking-[-.02em] text-white">
        <span className="shrink-0 tabular-nums text-[#0b1f10]">{match[1]}</span>
        <span>{match[2]}</span>
      </h3>
    );
  },
  h4: ({ children }) => <h4 className="mt-8 text-xs font-medium text-[#0b1f10]">{children}</h4>,
  ul: ({ children }) => <ul className="mt-5 list-disc space-y-2.5 pl-6 text-[17px] leading-[1.7] text-white/[0.84] marker:text-[#0b1f10]">{children}</ul>,
  ol: ({ children }) => <ol className="mt-5 list-decimal space-y-2.5 pl-6 text-[17px] leading-[1.7] text-white/[0.84] marker:font-semibold marker:text-[#0b1f10]">{children}</ol>,
  li: ({ children }) => <li className="pl-1.5">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="mt-7 rounded-[16px] bg-[#f4f6ef] px-5 py-5 sm:px-6 [&_p]:text-[16px] [&_p]:leading-7">{children}</blockquote>
  ),
  table: ({ children }) => (
    <div className="jt-wrap mt-7">
      <table className="jt min-w-[460px]">{children}</table>
    </div>
  ),
  th: ({ children, style }) => <th style={style}>{children}</th>,
  td: ({ children, style }) => <td style={style}>{children}</td>,
  code: ({ children }) => <code className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.9em] text-white">{children}</code>,
};

/** Block-level Markdown (GFM) in the long-form reading style. */
export function LongformMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  );
}

const inlineComponents: Components = {
  p: ({ children }) => <>{children}</>,
  strong: components.strong,
  a: components.a,
  code: components.code,
};

/** Inline Markdown (links, bold, code) without a wrapping paragraph. */
export function InlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={inlineComponents}>
      {children}
    </ReactMarkdown>
  );
}
