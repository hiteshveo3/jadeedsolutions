"use client";
/* Opens the question a link points at (/pricing#faq-refunds), on load and on later hash changes,
   and brings it into view. Search results and Jadeed AI link to these permanent ids (brief F11). */
import { useEffect } from "react";

export function OpenFaqOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id.startsWith("faq-")) return;
      const el = document.getElementById(id);
      if (!(el instanceof HTMLDetailsElement)) return;
      el.open = true;
      el.scrollIntoView({ block: "start" });
      el.querySelector("summary")?.focus({ preventScroll: true });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
