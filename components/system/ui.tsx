import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Shared look for the dashboard and client portal (owner, 22 Dec 2026): white cards with one
   hairline on sage, deep green accents, lime only on the one main button. The classes live in
   app/app/app.css. */

export const field = "jd-field";
export const primaryButton = "jd-btn s";
export const secondaryButton = "jd-btn s soft";
export const iconButton = "jd-x";
export const card = "jd-card";

/** A link inside running text. */
export const textLink = "font-medium text-[#1f5a2c] hover:text-[#0b1f10]";

export function Chip({ children, on = false, className }: { children: ReactNode; on?: boolean; className?: string }) {
  return <span className={cn("jd-pill", !on && "grey", className)}>{children}</span>;
}

export function Notice({ text, tone = "neutral" }: { text: string; tone?: "neutral" | "good" }) {
  if (!text) return null;
  return <p role="status" className={cn("jd-say mt-2", tone === "neutral" && "!bg-[#f4f6ef]")}>{text}</p>;
}

export function ErrorText({ error }: { error: string }) {
  return error ? <p role="alert" className="jd-err mt-2">{error}</p> : null;
}

/** The one selector everywhere: a bottom sheet on phones, a list under the field elsewhere. */
export { Select } from "./Select";

/* ------------------------------ safe rich text ------------------------------ */

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

function inline(text: string, allowExternal: boolean) {
  return text.split(INLINE).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index} className="font-medium text-[#0b1f10]">{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith("/")) return <Link key={index} href={href} className={textLink}>{label}</Link>;
      if (allowExternal && /^https?:\/\//.test(href)) return <a key={index} href={href} target="_blank" rel="noopener noreferrer" className={textLink}>{label}</a>;
      return <span key={index}>{label}</span>;
    }
    return <span key={index}>{part}</span>;
  });
}

/**
 * Plain words with a little formatting: paragraphs, "- " lists, **bold** and [links](/path).
 * No HTML is ever rendered, so anything typed is safe to show.
 */
export function RichText({ text, allowExternal = false, className }: { text: string; allowExternal?: boolean; className?: string }) {
  const blocks = text.replace(/\r/g, "").split(/\n{2,}/);
  return (
    <div className={cn("space-y-2.5", className)}>
      {blocks.map((block, index) => {
        const lines = block.split("\n").filter((line) => line.trim());
        if (lines.length && lines.every((line) => /^\s*[-•*]\s+/.test(line))) {
          return (
            <ul key={index} className="space-y-1">
              {lines.map((line, i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2e7d3c]" />
                  <span>{inline(line.replace(/^\s*[-•*]\s+/, ""), allowExternal)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="whitespace-pre-wrap break-words">
            {inline(block.replace(/^#+\s*/gm, ""), allowExternal)}
          </p>
        );
      })}
    </div>
  );
}
