"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { HugeiconsIcon, ExternalLinkIcon, CloseIcon } from "@/components/icons";

const CARD = 320;
const EDGE = 12;

/**
 * Footnote marker [n] that opens a small card with the source title and links, instead of
 * jumping to the bottom of the page. Written in Markdown as
 * [[4]](#ref-4 "Source title||https://first-link") by the post's ref() helper.
 * The card is kept inside the screen, so a marker near the edge never causes sideways scroll.
 */
export function FootnoteRef({ n, title, url }: { n: string; title?: string; url?: string }) {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(0);
  const [width, setWidth] = useState(CARD);
  const wrap = useRef<HTMLSpanElement>(null);
  const id = useId();

  useLayoutEffect(() => {
    if (!open || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const w = Math.min(CARD, vw - EDGE * 2);
    const ideal = r.left + r.width / 2 - w / 2;
    setWidth(w);
    setLeft(Math.min(Math.max(ideal, EDGE), vw - w - EDGE) - r.left);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span ref={wrap} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Source ${n}${title ? `: ${title}` : ""}`}
        onClick={() => setOpen((v) => !v)}
        className="rounded-[4px] px-0.5 text-[0.85em] font-semibold text-[#2e7d3c] underline decoration-[#2e7d3c]/30 underline-offset-4 transition-colors hover:decoration-[#2e7d3c]"
      >
        [{n}]
      </button>
      {open && (
        <span
          id={id}
          role="dialog"
          aria-label={`Source ${n}`}
          style={{ left, width }}
          className="absolute top-full z-30 mt-2 block rounded-[10px] border border-[#e3e7dc] bg-[#ffffff] p-4 text-left text-[14px] font-normal leading-6 text-[#2f3a2f]"
        >
          <span className="flex items-start justify-between gap-3">
            <span className="text-[12px] font-medium text-[#2e7d3c]">Source {n}</span>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="-m-1.5 grid h-8 w-8 place-items-center rounded-lg text-[#5a6156] hover:text-[#0b1f10]">
              <HugeiconsIcon icon={CloseIcon} size={16} />
            </button>
          </span>
          {title && <span className="mt-1 block text-[#0b1f10]">{title}</span>}
          <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {url && (
              <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-[#2e7d3c] underline decoration-[#2e7d3c]/30 underline-offset-4">
                Open source <HugeiconsIcon icon={ExternalLinkIcon} size={14} />
              </a>
            )}
            <a href={`#ref-${n}`} onClick={() => setOpen(false)} className="text-[#4a544a] underline decoration-[#4a544a]/30 underline-offset-4">
              All sources
            </a>
          </span>
        </span>
      )}
    </span>
  );
}
