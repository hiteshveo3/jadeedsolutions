"use client";

import { useEffect } from "react";

/**
 * One motion for every FAQ on the site. Any <details data-faq> opens and closes with a slow, eased
 * height change (240ms) and a soft fade of the answer, instead of snapping. The markup stays a plain
 * <details>, so answers are in the HTML for search engines, work without JavaScript and are found by
 * the browser's find-in-page. Under prefers-reduced-motion the panel simply toggles.
 */
const DURATION = 240; // motion brief M14: 220–280ms (was 520)
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function FaqMotion() {
  useEffect(() => {
    const running = new WeakMap<HTMLDetailsElement, Animation>();

    const onClick = (event: MouseEvent) => {
      const summary = (event.target as Element | null)?.closest("summary");
      const details = summary?.parentElement;
      if (!summary || !(details instanceof HTMLDetailsElement) || !details.hasAttribute("data-faq")) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      event.preventDefault();
      running.get(details)?.cancel();

      const closedHeight = summary.offsetHeight;
      const startHeight = details.offsetHeight;
      const opening = !details.open || details.hasAttribute("data-closing");
      details.style.overflow = "hidden";

      if (opening) {
        details.removeAttribute("data-closing");
        details.open = true;
        const endHeight = details.scrollHeight;
        const body = [...details.children].filter((el) => el !== summary) as HTMLElement[];
        body.forEach((el) => el.animate([{ opacity: 0, transform: "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: DURATION, easing: EASE }));
        const anim = details.animate([{ height: `${startHeight}px` }, { height: `${endHeight}px` }], { duration: DURATION, easing: EASE });
        running.set(details, anim);
        anim.onfinish = () => {
          details.style.overflow = "";
          running.delete(details);
        };
      } else {
        details.setAttribute("data-closing", "");
        const anim = details.animate([{ height: `${startHeight}px` }, { height: `${closedHeight}px` }], { duration: DURATION, easing: EASE });
        running.set(details, anim);
        anim.onfinish = () => {
          details.open = false;
          details.removeAttribute("data-closing");
          details.style.overflow = "";
          running.delete(details);
        };
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
