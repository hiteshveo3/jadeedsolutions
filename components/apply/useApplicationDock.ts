import { useLayoutEffect, type RefObject } from "react";
import s from "./guided.module.css";

// Use the bar's real height (including wrapped labels and the safe area) as
// reserved space. A software keyboard can leave less than one field visible.
// Let the action bar scroll with the fields while the keyboard is open.
export function useApplicationDock(form: RefObject<HTMLFormElement | null>, step: string, done: boolean) {
  useLayoutEffect(() => {
    const node = form.current;
    const guide = node?.closest("main");
    const dock = node?.querySelector<HTMLElement>("." + s.actions);
    if (!guide || !dock || !node || done) return;
    const viewport = window.visualViewport;
    let frame = 0;
    const measure = () => {
      const height = Math.ceil(dock.getBoundingClientRect().height);
      if (height) guide.style.setProperty("--action-height", height + "px");
    };
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const field = document.activeElement;
        const typing = field instanceof HTMLElement && node.contains(field) &&
          field.matches('input:not([type=radio],[type=checkbox],[readonly]), textarea');
        const keyboard = typing && !!viewport && viewport.scale <= 1.05 &&
          (innerHeight - viewport.height > 90 || (viewport.height < 440 && matchMedia("(pointer:coarse)").matches));
        guide.toggleAttribute("data-keyboard", keyboard);
        if (!keyboard) return;
        const box = field.getBoundingClientRect();
        const top = viewport.offsetTop;
        const bottom = top + viewport.height;
        if (box.bottom > bottom - 10 || box.top < top + 10) {
          field.scrollIntoView({ block: "center", behavior: "instant" });
        }
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(dock);
    viewport?.addEventListener("resize", update);
    node.addEventListener("focusin", update);
    node.addEventListener("focusout", update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      viewport?.removeEventListener("resize", update);
      node.removeEventListener("focusin", update);
      node.removeEventListener("focusout", update);
      guide.removeAttribute("data-keyboard");
      guide.style.removeProperty("--action-height");
    };
  }, [form, step, done]);
}
