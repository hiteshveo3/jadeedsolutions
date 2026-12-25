"use client";
/* Hide-and-seek bars (owner, 22 Dec 2026, after Bexford's useQuietBars). Reading down, the header, the
   phone tab bar and the AI button slide away; a small scroll up brings them back. They stay for an open menu, keyboard focus,
   in-page links and the top of the page, and return when the mouse reaches the top edge.
   <html data-bars="away">: bars are hidden. <html data-peek>: the mouse is at the top edge.
   useImmersive adds <html data-immersive> while a full-screen section (the film) is on screen. */
import { useEffect, type RefObject } from "react";

const TOP_ZONE = 160;
const DOWN = 14;
const UP = 22;

export function useQuietBars() {
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY, turn = last, down = false, held = false;
    let settle: ReturnType<typeof setTimeout>;
    const show = () => { delete root.dataset.bars; };
    const inUse = () => !!document.querySelector('[data-bar] [aria-expanded="true"], [data-dock] [aria-expanded="true"], [data-bar] :focus-visible, [data-dock] :focus-visible');
    const release = () => { clearTimeout(settle); settle = setTimeout(() => { held = false; }, 160); };
    const onScroll = () => {
      const y = Math.min(Math.max(window.scrollY, 0), root.scrollHeight - window.innerHeight);
      if (held) release();
      if (y === last) return;
      if (y > last !== down) { down = y > last; turn = last; }
      last = y;
      if (y < TOP_ZONE || held) show();
      else if (down && y - turn > DOWN && !inUse() && !("peek" in root.dataset)) root.dataset.bars = "away";
      else if (!down && turn - y > UP) show();
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a[href^="#"], a[href^="/#"]')) return;
      held = true;
      show();
      release();
    };
    const onFocus = (e: FocusEvent) => { if ((e.target as Element).closest?.("[data-bar], [data-dock]")) show(); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (e.clientY <= 10) { root.dataset.peek = ""; show(); }
      else if (e.clientY > 90 && "peek" in root.dataset && !inUse()) delete root.dataset.peek;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    return () => {
      clearTimeout(settle);
      show();
      delete root.dataset.peek;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);
}

/** While `area` covers the middle of the screen, every bar steps aside. */
export function useImmersive(area: RefObject<HTMLElement | null>, on = true) {
  useEffect(() => {
    const el = area.current, root = document.documentElement;
    if (!el || !on) return;
    const io = new IntersectionObserver(([e]) => root.toggleAttribute("data-immersive", e.isIntersecting), { rootMargin: "-40% 0px -40% 0px" });
    io.observe(el);
    return () => { io.disconnect(); root.removeAttribute("data-immersive"); };
  }, [area, on]);
}
