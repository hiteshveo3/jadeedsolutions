"use client";

/**
 * Article navigation: one reading tracker shared by the desktop contents rail and the phone/tablet
 * contents bar. Section positions are measured once (and again when the article changes size, e.g.
 * when an image loads), so scrolling only reads scrollY and looks up the position: no layout work
 * per frame. Every entry is a plain anchor link, so the contents still work without JavaScript.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowDown2, ArrowUp2 } from "@/components/glyphs";
import s from "./article.module.css";

export type NavSection = { id: string; title: string };
export type NavPart = { id: string; number?: number; title: string; minutes: number; sections: NavSection[] };

type Reading = { active: string; progress: number };
const ReadingContext = createContext<Reading>({ active: "", progress: 0 });

/** Distance from the top of the window at which a heading counts as "current" (header + bar + air). */
const READ_LINE = 150;

export function ReadingProvider({ ids, bodyId, children }: { ids: string[]; bodyId: string; children: ReactNode }) {
  const [state, setState] = useState<Reading>({ active: ids[0] ?? "", progress: 0 });
  const key = ids.join("|");

  useEffect(() => {
    const list = key.split("|");
    const body = document.getElementById(bodyId);
    if (!body) return;
    let offsets: number[] = [];
    let top = 0;
    let height = 1;
    let raf = 0;

    const measure = () => {
      const y = window.scrollY;
      offsets = list.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + y : Number.POSITIVE_INFINITY;
      });
      const r = body.getBoundingClientRect();
      top = r.top + y;
      height = Math.max(1, r.height);
    };
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const line = y + READ_LINE;
      let lo = 0;
      let hi = offsets.length - 1;
      let found = 0;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (offsets[mid] <= line) {
          found = mid;
          lo = mid + 1;
        } else hi = mid - 1;
      }
      const progress = Math.min(1, Math.max(0, (y + window.innerHeight * 0.4 - top) / height));
      const rounded = Math.round(progress * 100) / 100;
      const active = list[found] ?? list[0];
      setState((prev) => (prev.active === active && prev.progress === rounded ? prev : { active, progress: rounded }));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const remeasure = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    const ro = new ResizeObserver(remeasure);
    ro.observe(body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", remeasure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", remeasure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [key, bodyId]);

  return <ReadingContext.Provider value={state}>{children}</ReadingContext.Provider>;
}

const two = (n: number) => String(n).padStart(2, "0");

function useOutline(parts: NavPart[], total: number) {
  const { active, progress } = useContext(ReadingContext);
  const partOf = useMemo(() => {
    const m: Record<string, string> = {};
    for (const p of parts) {
      m[p.id] = p.id;
      for (const sec of p.sections) m[sec.id] = p.id;
    }
    return m;
  }, [parts]);
  const activePart = partOf[active] ?? parts[0]?.id;
  const left = Math.max(0, Math.ceil(total * (1 - progress)));
  return { active, activePart, progress, total, left };
}

export function toTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

function ProgressText({ progress, total, left }: { progress: number; total: number; left: number }) {
  if (progress <= 0.01) return <>{total} min read</>;
  if (progress >= 0.99) return <>Finished · {total} min read</>;
  return <>{Math.round(progress * 100)}% read · about {left} min left</>;
}

/** Desktop: a quiet contents column beside the text. Only the current part opens its sections. */
export function ContentsRail({ parts, minutes, footer }: { parts: NavPart[]; minutes: number; footer?: ReactNode }) {
  const { active, activePart, progress, total, left } = useOutline(parts, minutes);
  const numbered = parts.filter((p) => p.number).length;
  const flat = parts.length === 1 && !parts[0].number;
  return (
    <nav aria-label="Contents" className={s.rail}>
      <div className={s.railHead}>
        <span className={s.railTitle}>Contents</span>
        <span className={s.railMeta}>
          <ProgressText progress={progress} total={total} left={left} />
        </span>
      </div>
      <div className={s.progressTrack} aria-hidden="true">
        <i style={{ transform: `scaleX(${progress})` }} />
      </div>
      {flat ? (
        <ol className={s.sectionList} data-flat="true">
          {parts[0].sections.map((sec) => (
            <li key={sec.id}>
              <a href={`#${sec.id}`} aria-current={active === sec.id ? "location" : undefined}>{sec.title}</a>
            </li>
          ))}
        </ol>
      ) : (
      <ol className={s.partList} data-numbered={numbered > 0 ? "true" : undefined}>
        {parts.map((part) => {
          const open = part.id === activePart;
          return (
            <li key={part.id} data-open={open ? "true" : undefined}>
              <a href={`#${part.id}`} className={s.partLink} aria-current={active === part.id ? "location" : undefined}>
                {numbered > 0 && <span className={s.partNum} aria-hidden="true">{part.number ? two(part.number) : ""}</span>}
                <span>{part.title}</span>
              </a>
              {open && part.sections.length > 0 && (
                <ol className={s.sectionList}>
                  {part.sections.map((sec) => (
                    <li key={sec.id}>
                      <a href={`#${sec.id}`} aria-current={active === sec.id ? "location" : undefined}>{sec.title}</a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          );
        })}
      </ol>
      )}
      <div className={s.railFoot}>
        <button type="button" onClick={toTop} className={s.topBtn} data-shown={progress > 0.04 ? "true" : undefined} tabIndex={progress > 0.04 ? 0 : -1} aria-hidden={progress > 0.04 ? undefined : true}>
          <ArrowUp2 size={16} variant="Linear" color="currentColor" aria-hidden="true" /> Back to top
        </button>
        {footer}
      </div>
    </nav>
  );
}

/** Phones and tablets: a slim bar that sticks under the site header while the article is on screen.
 *  It names the current part and opens the full contents. Built on <details>, so it opens without JS. */
export function ContentsBar({ parts, minutes }: { parts: NavPart[]; minutes: number }) {
  const { active, activePart, progress, total, left } = useOutline(parts, minutes);
  const ref = useRef<HTMLDetailsElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const current = parts.find((p) => p.id === activePart) ?? parts[0];
  const count = parts.filter((p) => p.number).length;

  const close = useCallback((focus: boolean) => {
    const d = ref.current;
    if (!d || !d.open) return;
    d.open = false;
    if (focus) d.querySelector("summary")?.focus();
  }, []);

  useEffect(() => {
    if (!open || !panel.current) return;
    const el = panel.current.querySelector<HTMLElement>('[aria-current="location"]');
    if (el) panel.current.scrollTop = Math.max(0, el.offsetTop - panel.current.clientHeight / 2);
  }, [open]);

  return (
    <details
      ref={ref}
      className={s.bar}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          close(true);
        }
      }}
    >
      <summary className={s.barSummary}>
        <span className={s.srOnly}>Contents. </span>
        <span className={s.barPart}>{current?.number ? `Part ${current.number} of ${count}` : "Contents"}</span>
        <span className={s.barTitle}>{current?.number ? current.title : count > 0 ? `${count} parts` : (current?.sections.find((x) => x.id === active)?.title ?? `${current?.sections.length ?? 0} sections`)}</span>
        <span className={s.barMeta}>{progress > 0.01 && progress < 0.99 ? `${left} min left` : `${total} min`}</span>
        <span className={s.barChevron} aria-hidden="true"><ArrowDown2 size={16} variant="Linear" color="currentColor" /></span>
        <span className={s.barTrack} aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></span>
      </summary>
      <div
        ref={panel}
        className={s.barPanel}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) close(false);
        }}
      >
        <ol className={s.sheetParts}>
          {parts.map((part) => (
            <li key={part.id}>
              {(part.number || parts.length > 1) && <a href={`#${part.id}`} className={s.sheetPart} aria-current={active === part.id ? "location" : undefined}>
                {part.number ? <span className={s.partNum} aria-hidden="true">{two(part.number)}</span> : null}
                <span>{part.title}</span>
              </a>}
              {part.sections.length > 0 && (
                <ol className={s.sheetSections}>
                  {part.sections.map((sec) => (
                    <li key={sec.id}>
                      <a href={`#${sec.id}`} aria-current={active === sec.id ? "location" : undefined}>{sec.title}</a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
        <button type="button" className={s.sheetTop} onClick={() => { close(false); toTop(); }}>
          <ArrowUp2 size={16} variant="Linear" color="currentColor" aria-hidden="true" /> Back to top
        </button>
      </div>
    </details>
  );
}
