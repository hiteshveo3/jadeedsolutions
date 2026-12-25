"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "@/components/glyphs";

/* Phones only: one sticky action to this page's own application. Appears once the hero is
   out of view and hides while the application is on screen. The site-wide bar (which
   points to /contact) is switched off on this route. */
export function PhoneBar() {
  const [heroGone, setHeroGone] = useState(false);
  const [applyVisible, setApplyVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("gi-top");
    const apply = document.getElementById("apply");
    if (!hero || !apply) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroGone(!e.isIntersecting);
        if (e.target === apply) setApplyVisible(e.isIntersecting);
      }
    });
    io.observe(hero);
    io.observe(apply);
    return () => io.disconnect();
  }, []);

  const show = heroGone && !applyVisible;
  return (
    <div
      aria-hidden={!show || undefined}
      className={`fixed inset-x-0 bottom-0 z-[65] border-t border-[#e5e9e1] bg-[#ffffff]/95 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-[transform,opacity] duration-300 motion-reduce:transition-none md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <a href="#apply" tabIndex={show ? undefined : -1} className="gi-btn gi-btn-primary w-full justify-between">
        <span className="pl-1">See if you qualify</span>
        <span className="gi-chip">
          <ArrowRight size={36} variant="Linear" color="#111827" />
        </span>
      </a>
    </div>
  );
}
