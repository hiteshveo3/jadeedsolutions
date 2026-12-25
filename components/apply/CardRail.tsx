import { Children, createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import s from "./guided.module.css";

export { useApplicationDock } from "./useApplicationDock";

type Props = {
  label: string;
  current: number;
  className: string;
  children: ReactNode;
  names?: string[];
  /** On phones, show every choice as a stacked list from the start instead of a swipe strip. */
  startAll?: boolean;
  onSelect?: (index: number) => void;
};

// The form must never continue with an answer that has scrolled out of view.
export const RailPreviewContext = createContext<(browsingOther: boolean) => void>(() => {});

export function CardRail({ label, current, className, children, names, startAll }: Props) {
  const listId = useId();
  const list = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const [visible, setVisible] = useState(Math.max(0, current));
  const [all, setAll] = useState(false);
  useEffect(() => {
    if (startAll && window.matchMedia("(max-width: 850px)").matches) setAll(true);
  }, [startAll]);
  const reportPreview = useContext(RailPreviewContext);
  const previous = useRef(current);

  // Only the native radio group commits an answer. The strip and the comparison
  // list share the same controls, descriptions, form values and keyboard order.
  function reveal(index: number, instant = false) {
    const rail = list.current;
    const item = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !item || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollTo({
      left: item.offsetLeft - (rail.firstElementChild as HTMLElement).offsetLeft,
      behavior: instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useLayoutEffect(() => {
    const rail = list.current!;
    const update = () => {
      if (rail.scrollWidth > rail.clientWidth) {
        const index = Math.max(current, 0);
        setVisible(index);
        reveal(index, true);
      } else if (!all) setVisible(Math.max(0, current));
    };
    // Re-enter a step at its selected card. Preserve an uncommitted preview
    // during height changes, e.g. the phone toolbar collapsing.
    if (previous.current !== current) {
      previous.current = current;
      setVisible(Math.max(0, current));
      if (!all) reveal(current);
    } else if (!all) update();
    const query = window.matchMedia("(max-width: 850px)");
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [current, all]);

  useLayoutEffect(() => {
    const rail = list.current!;
    const index = all ? Math.max(0, current) : visible;
    for (let i = 0; i < rail.children.length; i++) {
      rail.children[i].setAttribute("data-preview", String(i === index));
    }
    reportPreview(!all && rail.scrollWidth > rail.clientWidth && current >= 0 && index !== current);
  }, [visible, current, all, reportPreview]);
  useLayoutEffect(() => () => reportPreview(false), [reportPreview]);

  function browse(index: number) {
    if (index < 0 || index >= count) return;
    setVisible(index);
    reveal(index);
  }

  return <>
    <div className={s.railNav}>
      <button type="button" className={s.seeAll} aria-expanded={all} aria-controls={listId} onClick={() => setAll(!all)}>
        <LayoutGrid size={17} strokeWidth={2.2} aria-hidden="true"/>{all ? "Show cards" : "See all"}
      </button>
      {!all && <>
        <button type="button" aria-label={"Previous " + label} aria-disabled={visible === 0} aria-controls={listId} onClick={() => browse(visible - 1)}>
          <ArrowLeft size={18} strokeWidth={2.3} aria-hidden="true"/>
        </button>
        <span className={s.position} aria-live="polite" aria-atomic="true">
          <span className={s.sr}>{(names?.[visible] || label) + ", "}</span>
          {visible + 1} of {count}
        </span>
        <button type="button" aria-label={"Next " + label} aria-disabled={visible === count - 1} aria-controls={listId} onClick={() => browse(visible + 1)}>
          <ArrowRight size={18} strokeWidth={2.3} aria-hidden="true"/>
        </button>
      </>}
    </div>
    <div id={listId} className={className + " " + s.rail} ref={list} data-rail={label}
      data-more={visible < count - 1} data-all={all} onScroll={event => {
        const el = event.currentTarget;
        const first = el.children[0] as HTMLElement;
        const second = el.children[1] as HTMLElement;
        if (all || !second || el.scrollWidth <= el.clientWidth) return;
        const index = el.scrollWidth - el.clientWidth - el.scrollLeft < 2 ? count - 1 :
          Math.round(el.scrollLeft / (second.offsetLeft - first.offsetLeft));
        setVisible(Math.min(count - 1, Math.max(0, index)));
      }}>
      {children}
    </div>
  </>;
}
