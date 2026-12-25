"use client";
/* Opens the site search over any page. Open it with:
   - window.dispatchEvent(new CustomEvent("open-jadeed-search", { detail: { q } }))  (header, menu)
   - Ctrl/Cmd + K, or "/" when not typing in a field.
   Phones get a full screen; wider screens a centred panel. Rendered into <body>. */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { loadIndex } from "@/lib/search/engine";
import { SearchExperience } from "./SearchExperience";
import s from "./search.module.css";

export function openSearch(q = "") {
  window.dispatchEvent(new CustomEvent("open-jadeed-search", { detail: { q } }));
}
/** Start loading the index early (on hover or focus of a search button). */
export function preloadSearch() {
  loadIndex().catch(() => {});
}

export function SearchPanel() {
  const [open, setOpen] = useState<{ q: string } | null>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const show = (q = "") => { opener.current = document.activeElement; setOpen({ q }); };
    const onOpen = (e: Event) => show((e as CustomEvent<{ q?: string } | undefined>).detail?.q ?? "");
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); show(); }
      else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); show(); }
    };
    window.addEventListener("open-jadeed-search", onOpen);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("open-jadeed-search", onOpen); window.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => { html.style.overflow = prev; };
  }, [open]);

  if (!open) return null;
  const close = () => { setOpen(null); (opener.current as HTMLElement | null)?.focus?.(); };

  return createPortal(
    <div className={s.overlay} role="dialog" aria-modal="true" aria-label="Search the site">
      <div className={s.scrim} onClick={close} />
      <SearchExperience mode="panel" initialQuery={open.q} onClose={close} />
    </div>,
    document.body,
  );
}
