"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/system/Icon";

/** One panel for everything that opens over a screen: from the bottom on phones; at the right side or
    in the middle on a computer. Escape and the dimmed page close it, focus stays inside and goes back
    to where it was. */
export function Sheet({ title, children, footer, onClose, place = "side" }: { title: string; children: ReactNode; footer?: ReactNode; onClose: () => void; place?: "side" | "mid" }) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const scroll = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const inside = () => Array.from(box.current?.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input:not([hidden]):not([type="hidden"]),textarea,[tabindex="0"]') ?? []).filter((el) => el.offsetParent !== null);
    const first = box.current?.querySelector<HTMLElement>("[data-first], .body input:not([hidden]), .body textarea");
    // On phones the keyboard only opens when they tap the field themselves.
    if (first && window.matchMedia("(min-width: 1024px)").matches) first.focus();
    else box.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector('[role="listbox"], [data-pop]')) close.current();
      if (event.key !== "Tab") return;
      const all = inside();
      if (!all.length || !box.current) return;
      const at = document.activeElement;
      if (!box.current.contains(at)) return;
      if (event.shiftKey && (at === all[0] || at === box.current)) {
        event.preventDefault();
        all[all.length - 1].focus();
      } else if (!event.shiftKey && at === all[all.length - 1]) {
        event.preventDefault();
        all[0].focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.body.style.overflow = scroll;
      document.removeEventListener("keydown", onKey, true);
      before?.focus?.();
    };
  }, []);

  return createPortal(
    <>
      <div className="jd-scrim" onClick={onClose} aria-hidden="true" />
      <div ref={box} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} className={`jd-sheet ${place} outline-none`}>
        <header>
          <h2 id={id}>{title}</h2>
          <button type="button" className="jd-x" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        </header>
        <div className="body">{children}</div>
        {footer ? <footer>{footer}</footer> : null}
      </div>
    </>,
    document.body
  );
}
