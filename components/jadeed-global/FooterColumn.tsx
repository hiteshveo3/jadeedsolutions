"use client";
/* One footer link column. On phones the heading is a button that opens its list (one tap target
   per row, 56px high); from 760px up every list shows and the button is hidden by CSS. The links
   arrive as children, so they are still rendered on the server. Without JavaScript the footer's
   <noscript> style opens every list. */
import { useState, type ReactNode } from "react";
import { ArrowDown2 } from "@/components/glyphs";
import f from "./footer.module.css";

export function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label={`Footer: ${title}`} className={f.col}>
      <p className={f.colTitle}>{title}</p>
      <button type="button" className={f.colToggle} aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
        <ArrowDown2 size={20} color="currentColor" variant="Linear" className={f.chev} aria-hidden="true" />
      </button>
      <ul data-foot-panel="" className={f.colList} data-open={open || undefined}>
        {children}
      </ul>
    </nav>
  );
}
