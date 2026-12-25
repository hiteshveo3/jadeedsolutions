"use client";
/* The header takes its colour from the section under it (owner, 22 Dec 2026): over a dark section the bar and its
   open menu are that section's dark colour with light text; over anything light they stay white.
   No page needs a marker: the hook reads the first solid background just below the bar. */
import { useEffect, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";

/** paint: the dark section's colour (none = the white bar). clear: top of the page, with the section running behind the bar. */
export type BarTone = { paint?: string; clear?: boolean };

const TOP = 24;

function under(bar: HTMLElement): BarTone {
  const y = bar.offsetHeight + 2;
  for (const el of document.elementsFromPoint(window.innerWidth / 2, y)) {
    /* full-width sections only: a dark card or button passing under the bar does not count */
    if (!el.closest("main, footer") || el.getBoundingClientRect().width < bar.offsetWidth - 2) continue;
    const { backgroundColor, backgroundImage } = getComputedStyle(el);
    const paint = [backgroundColor, ...(backgroundImage.match(/rgba?\([^)]+\)/g) ?? [])].find((c) => {
      const alpha = c.match(/[\d.]+/g)?.[3];
      return c.startsWith("rgb") && (alpha === undefined || Number(alpha) > 0.9);
    });
    if (!paint) continue;
    const [r, g, b] = paint.match(/[\d.]+/g)!.map(Number);
    if (0.299 * r + 0.587 * g + 0.114 * b > 100) return {};
    return { paint, clear: window.scrollY <= TOP && el.getBoundingClientRect().top <= 0 };
  }
  return {};
}

export function useBarTone(bar: RefObject<HTMLElement | null>, start: BarTone = {}) {
  const [tone, setTone] = useState<BarTone>(start);
  const path = usePathname();
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      if (!bar.current) return;
      const next = under(bar.current);
      setTone((now) => (now.paint === next.paint && !!now.clear === !!next.clear ? now : next));
    };
    const ask = () => { frame ||= requestAnimationFrame(read); };
    read();
    /* content that loads, opens or closes moves the sections under a still bar */
    const size = new ResizeObserver(ask);
    size.observe(document.body);
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [bar, path]);
  return tone;
}
