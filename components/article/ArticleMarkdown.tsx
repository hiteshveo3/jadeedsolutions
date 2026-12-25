/**
 * Renders an article's Markdown on the server with the shared article typography.
 * Presentation only: the words stay exactly as written. A few patterns get a better form:
 * - a paragraph that is all bold and reads as a sentence becomes a quiet pull statement;
 *   a short all-bold line ("Campaign Structure:") becomes a label;
 * - "**Important Warning:** …" becomes a warning note;
 * - a list whose items start with a bold term becomes a two-column term list;
 * - fenced blocks named in diagrams.tsx (```chain, ```levels …) become diagrams;
 * - "### " inside a section renders as h4, because the section title itself is the h3.
 */
import { Children, isValidElement, type ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Screenshot } from "@/components/blog/Screenshot";
import { hastText, rehypeTables, remarkSoftBreaks } from "./content";
import { Diagram, isDiagram } from "./diagrams";
import s from "./article.module.css";

type H = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: H[] };

const meaningful = (n?: H[]) => (n ?? []).filter((c) => !(c.type === "text" && !(c.value ?? "").trim()));

/** Drops a leading " — " or ": " left over after a bold term is moved to its own column. */
function trimLead(nodes: ReactNode[]): ReactNode[] {
  const out = [...nodes];
  while (out.length && typeof out[0] === "string") {
    const t = (out[0] as string).replace(/^\s*[—–:-]?\s*/, "");
    if (t) {
      out[0] = t;
      break;
    }
    out.shift();
  }
  return out;
}

const components: Components = {
  h2: ({ children, node }) => <h3 id={(node?.properties?.id as string) ?? undefined}>{children}</h3>,
  h3: ({ children }) => <h4>{children}</h4>,
  h4: ({ children }) => <h5>{children}</h5>,

  p: ({ children, node }) => {
    const kids = meaningful((node as H | undefined)?.children);
    if (kids.some((k) => k.tagName === "img")) return <div className={s.media}>{children}</div>;
    if (kids.length === 1 && kids[0].tagName === "strong") {
      const text = hastText(kids[0]).trim();
      if (text.length < 48 && !/[.!?]["”]?$/.test(text)) return <p className={s.label}>{children}</p>;
      return <p className={s.statement}>{children}</p>;
    }
    if (kids[0]?.tagName === "strong" && /^(important\s+)?(warning|note)\b/i.test(hastText(kids[0]))) {
      return <p className={s.warning}>{children}</p>;
    }
    return <p>{children}</p>;
  },

  li: ({ children, node }) => {
    const kids = meaningful((node as H | undefined)?.children);
    const startsBold = kids[0]?.tagName === "strong" && kids.length > 1;
    if (!startsBold) return <li>{children}</li>;
    const arr = Children.toArray(children);
    const at = arr.findIndex((c) => isValidElement(c));
    if (at < 0) return <li>{children}</li>;
    return (
      <li className={s.termItem}>
        <span className={s.term}>{arr[at]}</span>
        <span className={s.termText}>{trimLead(arr.slice(at + 1))}</span>
      </li>
    );
  },

  ul: ({ children, node }) => {
    const items = meaningful((node as H | undefined)?.children).filter((c) => c.tagName === "li");
    const terms = items.length > 1 && items.every((li) => meaningful(li.children)[0]?.tagName === "strong");
    return <ul className={terms ? s.terms : undefined}>{children}</ul>;
  },

  a: ({ href, children }) => {
    const external = /^https?:\/\//.test(href ?? "");
    return (
      <a href={href} {...(external ? { rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  },

  img: ({ src, alt }) => {
    const path = typeof src === "string" ? src : "";
    if (path.startsWith("/screenshots/")) return <Screenshot id={path.slice(13, -5)} />;
    return (
      <figure className={s.figure}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={path} alt={alt ?? ""} loading="lazy" decoding="async" />
        {alt && <figcaption>{alt}</figcaption>}
      </figure>
    );
  },

  table: ({ children, node }) => {
    const p = (node as H | undefined)?.properties ?? {};
    return (
      <div className={s.tableWrap} data-stack={p.dataStack ? "true" : undefined} data-cols={String(p.dataCols ?? "")} tabIndex={0} role="region" aria-label="Table">
        <table className={s.table}>{children}</table>
      </div>
    );
  },
  td: ({ children, node }) => {
    const p = (node as H | undefined)?.properties ?? {};
    const bar = p.dataBar as string | undefined;
    return (
      <td className={(p.className as string[] | undefined)?.join(" ")} data-label={p.dataLabel as string}>
        {bar ? (
          <span className={s.barCell}>
            <span className={s.barValue}>{children}</span>
            <span className={s.meter} aria-hidden="true"><i style={{ width: `${bar}%` }} /></span>
          </span>
        ) : (
          children
        )}
      </td>
    );
  },
  th: ({ children, node }) => {
    const p = (node as H | undefined)?.properties ?? {};
    return (
      <th scope={p.scope as string} className={(p.className as string[] | undefined)?.join(" ")} data-label={p.dataLabel as string}>
        {children}
      </th>
    );
  },

  pre: ({ children, node }) => {
    const code = (node as H | undefined)?.children?.[0];
    const lang = ((code?.properties?.className as string[] | undefined)?.[0] ?? "").replace("language-", "");
    if (isDiagram(lang)) return <>{children}</>;
    return <pre className={s.pre}>{children}</pre>;
  },
  code: ({ className, children }) => {
    const lang = (className ?? "").replace("language-", "");
    if (isDiagram(lang)) return <Diagram kind={lang} src={String(children ?? "")} />;
    return <code className={className}>{children}</code>;
  },
};

export function ArticleMarkdown({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm, remarkSoftBreaks]} rehypePlugins={[rehypeTables]} components={components}>
      {children}
    </Markdown>
  );
}
