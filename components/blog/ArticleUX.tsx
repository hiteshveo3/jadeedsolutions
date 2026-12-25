"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HugeiconsIcon, ArrowRightIcon, ArrowUpIcon, ArrowDownIcon } from "@/components/icons";

const INK = "#0b1f10";
const LINE = "#dfe6d6";

/** Scrolls to the top; jumps instead when the visitor prefers less motion. */
function toTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

/** Reads scroll position inside #article-body: % read and current section. */
function useReading(minutes: number) {
  const [pct, setPct] = useState(0);
  const [label, setLabel] = useState("Before you start");
  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("article-body");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.5;
      const done = Math.min(1, Math.max(0, (window.innerHeight * 0.3 - r.top) / total));
      setPct(Math.round(done * 100));
      let cur = "";
      el.querySelectorAll<HTMLElement>("h2[id]").forEach((h) => {
        if (h.getBoundingClientRect().top < 160) cur = h.innerText;
      });
      if (cur) setLabel(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { pct, label, left: Math.max(0, Math.ceil(minutes * (1 - pct / 100))) };
}

/** Rail card: progress ring, current section, % read, minutes left. Phones get a thin bar at the top. */
export function ProgressCard({ minutes }: { minutes: number }) {
  const { pct, label, left } = useReading(minutes);
  const c = 2 * Math.PI * 15;
  return (
    <>
      <div className="fixed left-0 top-0 z-[60] h-[3px] bg-[#2e7d3c] lg:hidden" style={{ width: pct + "%" }} aria-hidden="true" />
      <div className="surface hidden items-center gap-3 rounded-2xl p-3.5 lg:flex">
        <svg width="40" height="40" viewBox="0 0 36 36" className="shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="15" fill="none" stroke="#d9e3cc" strokeWidth="3.5" />
          <circle
            cx="18" cy="18" r="15" fill="none" stroke="#2e7d3c" strokeWidth="3.5" strokeLinecap="round"
            strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} className="transition-[stroke-dashoffset] duration-150 motion-reduce:transition-none"
          />
        </svg>
        <div className="min-w-0 flex-1 text-[13px] leading-snug">
          <div className="truncate font-semibold" style={{ color: INK }}>{label}</div>
          <div className="text-[#5a6156]">{pct}% read · about {left} min left</div>
        </div>
        <button
          type="button"
          aria-label="Back to top"
          title="Back to top"
          tabIndex={pct > 3 ? 0 : -1}
          aria-hidden={pct > 3 ? undefined : true}
          onClick={toTop}
          className={"grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#ffffff] text-[#0b1f10] transition-[opacity,background-color] duration-300 hover:bg-[#e6ecdc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1f10] motion-reduce:transition-none " + (pct > 3 ? "opacity-100" : "pointer-events-none opacity-0")}
        >
          <HugeiconsIcon icon={ArrowUpIcon} size={18} />
        </button>
      </div>
    </>
  );
}

/** Collapsed "On this page" list at the top of the article. */
export function TocAccordion({ links }: { links: { title: string; id: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="surface mb-10 rounded-2xl">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="toc-list"
        className="flex min-h-12 w-full items-center justify-between px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-[#5a6156]"
      >
        On this page
        <HugeiconsIcon icon={ArrowDownIcon} size={16} className={"transition-transform duration-500 motion-reduce:transition-none " + (open ? "rotate-180" : "")} />
      </button>
      {open && (
        <ol id="toc-list" className="grid gap-x-8 gap-y-1 border-t px-3 py-3 text-[14px] sm:grid-cols-2" style={{ borderColor: LINE }}>
          {links.map((l) => (
            <li key={l.id}>
              <a href={"#" + l.id} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-[#ffffff]" style={{ color: INK }}>
                {l.title}
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** Lime call-to-action card for the rail. */
export function RailCta({ href = "/apply?from=article" }: { href?: string }) {
  return (
    <div className="rounded-2xl bg-[#a6e22e] p-5" style={{ color: INK }}>
      <div className="text-[11px] font-medium uppercase tracking-[0.14em] opacity-70">Not sure where to start?</div>
      <div className="mt-2 text-[20px] font-medium leading-tight">Tell us about your business</div>
      <p className="mt-2 text-[13px] leading-snug opacity-80">
        Share your trade, location and goals. We’ll review your application and reply if we can help.
      </p>
      <Link href={href} rel="noreferrer" className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#ffffff] py-2.5 text-[14px] font-medium">
        Start your application <HugeiconsIcon icon={ArrowRightIcon} size={16} />
      </Link>
    </div>
  );
}

/** Phones and tablets only: a quiet link at the end of the article. On desktop the arrow lives in
 *  ProgressCard. The bottom-right corner belongs to Jadeed AI alone (owner, 19 Dec 2026). */
export function BackToTop() {
  return (
    <div className="flex justify-center px-5 pb-12 lg:hidden">
      <button type="button" onClick={toTop} className="inline-flex min-h-11 items-center gap-2 px-4 text-[15px] font-medium text-[#0b1f10] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1f10]">
        <HugeiconsIcon icon={ArrowUpIcon} size={18} /> Back to top
      </button>
    </div>
  );
}
