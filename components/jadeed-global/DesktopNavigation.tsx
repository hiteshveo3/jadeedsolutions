"use client";
/* Desktop navigation with full-width mega menus, working like the AFS Removals header (owner, 22 Dec 2026).
   The four menu words are real links to their main page; pointing at one rolls its panel open, a finger's first
   tap opens and the second follows the link, ArrowDown steps into the panel, Escape goes back to the word.
   Every panel is always in the page (the ones not in use are `hidden`), so search engines and AI crawlers
   read all the links from the server's HTML. */
import { ArrowDown2 } from "@/components/glyphs";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { NavItem } from "@/lib/global-nav";
import { MegaPanel } from "./MegaPanel";
import s from "./mega.module.css";

const OPEN_DELAY = 110;
const CLOSE_DELAY = 160;

export function DesktopNavigation({ items, current }: { items: NavItem[]; current?: string }) {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState<string | null>(null);
  /* the last menu stays drawn while the panel rolls shut; `enter` is the side its content comes from */
  const [shown, setShown] = useState<{ id: string | null; enter: "first" | "left" | "right" }>({ id: null, enter: "first" });
  const [height, setHeight] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const now = useRef<string | null>(null);
  const tap = useRef<{ touch: boolean; wasOpen: boolean } | null>(null);
  const order = items.map((i) => i.menu?.id);

  const go = useCallback((id: string | null) => {
    window.clearTimeout(timer.current);
    if (id === now.current) return;
    if (id) setShown({ id, enter: !now.current ? "first" : order.indexOf(id) > order.indexOf(now.current) ? "right" : "left" });
    now.current = id;
    setOpen(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const soon = (id: string | null) => {
    window.clearTimeout(timer.current);
    if (id && now.current) return go(id);
    timer.current = window.setTimeout(() => go(id), id ? OPEN_DELAY : CLOSE_DELAY);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { go(null); }, [path, go]);
  useEffect(() => {
    const el = shown.id ? root.current?.querySelector<HTMLElement>(`#mega-${shown.id}`) : null;
    if (!el) return;
    const watch = new ResizeObserver(() => setHeight(el.offsetHeight));
    watch.observe(el);
    return () => watch.disconnect();
  }, [shown.id]);
  useEffect(() => {
    if (!open) return;
    const from = window.scrollY;
    const down = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) go(null); };
    const scroll = () => { if (Math.abs(window.scrollY - from) > 80) go(null); };
    document.addEventListener("pointerdown", down);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { document.removeEventListener("pointerdown", down); window.removeEventListener("scroll", scroll); };
  }, [open, go]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !now.current) return;
    const id = now.current;
    go(null);
    root.current?.querySelector<HTMLElement>(`[aria-controls="mega-${id}"]`)?.focus();
  };

  return (
    <div ref={root} onKeyDown={onKey} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) go(null); }}>
      <ul className={s.nav}>
        {items.map((item) => {
          const id = item.menu?.id;
          const isOpen = !!id && open === id;
          const on = current === item.href || path === item.href || path.startsWith(`${item.href}/`);
          if (!id) {
            return <li key={item.label}><a className={s.top} href={item.href} aria-current={on ? "page" : undefined} onPointerEnter={(e) => { if (e.pointerType === "mouse") soon(null); }}>{item.label}</a></li>;
          }
          return (
            <li key={item.label} onPointerEnter={(e) => { if (e.pointerType === "mouse") soon(id); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") soon(null); }}>
              <a
                className={s.top} href={item.href} aria-current={on ? "page" : undefined} aria-expanded={isOpen} aria-controls={`mega-${id}`}
                onPointerDown={(e) => { tap.current = { touch: e.pointerType !== "mouse", wasOpen: isOpen }; }}
                onClick={(e) => {
                  const t = tap.current;
                  tap.current = null;
                  if (t?.touch && !t.wasOpen) { e.preventDefault(); go(id); } else go(null);
                }}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowDown") return;
                  e.preventDefault();
                  go(id);
                  requestAnimationFrame(() => requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`#mega-${id} a`)?.focus()));
                }}>
                {item.label}
                <ArrowDown2 size={14} aria-hidden="true" className={s.chev} />
              </a>
            </li>
          );
        })}
      </ul>

      {open && <div className={s.scrim} aria-hidden="true" onPointerEnter={() => soon(null)} />}
      <div
        className={s.panel} data-open={open ? "" : undefined} style={{ height: open ? height : 0 }}
        onPointerEnter={() => window.clearTimeout(timer.current)} onPointerLeave={(e) => { if (e.pointerType === "mouse") soon(null); }}
        onClick={(e) => { if ((e.target as HTMLElement).closest("a, [data-close]")) go(null); }}>
        {items.map((item) => item.menu && (
          <div key={item.menu.id} id={`mega-${item.menu.id}`} hidden={shown.id !== item.menu.id} data-enter={shown.enter}>
            <MegaPanel menu={item.menu} label={item.label} path={path} />
          </div>
        ))}
      </div>
    </div>
  );
}
