"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Chart / Table switch for a figure. Both views are in the HTML (the table is crawlable and
 * readable without JavaScript); the table stays hidden until asked for. The switch is a sage
 * tray with a white thumb that slides to the choice.
 *
 * Motion plays once: a figure below the fold waits ("is-pending") and animates when 35% of it
 * scrolls into view. A figure already on screen at load, or any figure under reduced motion,
 * stays still and fully drawn.
 */
export function FigureSwitch({ chart, table, label }: { chart: ReactNode; table: ReactNode; label: string }) {
  const [view, setView] = useState<"chart" | "table">("chart");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;
    el.classList.add("is-pending");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.remove("is-pending");
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const option = (v: "chart" | "table", text: string) => (
    <button
      type="button"
      role="radio"
      aria-checked={view === v}
      onClick={() => setView(v)}
      className={`relative z-[1] min-h-11 rounded-[7px] px-5 text-[15px] transition-colors duration-200 ${view === v ? "text-[#0b1f10]" : "text-[#5a6156] hover:text-[#0b1f10]"}`}
    >
      {text}
    </button>
  );

  return (
    <div className="mt-5">
      <div role="radiogroup" aria-label={`Show "${label}" as`} className="relative mb-5 inline-grid grid-cols-2 rounded-[10px] bg-[#e6ecdc] p-1">
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[7px] bg-[#ffffff] transition-transform duration-300 [transition-timing-function:cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none"
          style={{ transform: view === "table" ? "translateX(100%)" : "none" }}
        />
        {option("chart", "Chart")}
        {option("table", "Table")}
      </div>
      <div ref={box} className="fig-motion" hidden={view !== "chart"}>
        {chart}
      </div>
      <div hidden={view !== "table"}>{table}</div>
    </div>
  );
}
