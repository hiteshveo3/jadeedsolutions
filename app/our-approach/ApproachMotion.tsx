"use client";

/* Motion for /our-approach (22 Dec 2026, owner asked for a livelier page in the homepage style).
   Everything plays once, uses transform/opacity only and is skipped under reduced motion. */
import { useEffect, useRef, type ReactNode } from "react";
import s from "./approach.module.css";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Turns on scroll reveals for the page once JS runs, so the content is never hidden without it. */
export function RevealRoot({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || reduced() || !("IntersectionObserver" in window)) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-rv]")];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const art = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-in", ""); art.unobserve(e.target); } }),
      { threshold: 0.35 },
    );
    root.setAttribute("data-anim", "");
    items.forEach((el) => (el.dataset.rv === "draw" ? art : io).observe(el));
    return () => { io.disconnect(); art.disconnect(); };
  }, []);
  return <div ref={ref} className={s.page}>{children}</div>;
}
