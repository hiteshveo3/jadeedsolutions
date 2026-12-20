"use client";

import { useId, useRef } from "react";

/** A normal reference link also works before hydration or without native popovers. */
export function FootnoteRef({ number, name, url }: { number: string; name: string; url: string }) {
  const card = useRef<HTMLSpanElement>(null);
  const id = useId();
  const href = `#ref-${number}`;
  return (
    <>
      <a
        href={href}
        aria-label={`Source ${number}, ${name}`}
        aria-controls={id}
        className="px-0.5 text-[0.85em] font-semibold text-[#BEF70A] underline underline-offset-4"
        onClick={(event) => {
          if (!card.current?.showPopover || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          card.current.showPopover();
        }}
      >
        [{number}]
      </a>
      <span
        id={id}
        ref={card}
        popover="auto"
        role="dialog"
        aria-label={`Source ${number}`}
        className="fixed inset-0 m-auto hidden h-fit max-h-[85vh] w-[min(90vw,24rem)] overflow-auto rounded-2xl border border-white/20 bg-[#0B1F12] p-5 text-left text-[15px] font-normal leading-6 text-white shadow-2xl backdrop:bg-black/40 [&:popover-open]:block"
      >
        <span className="mb-2 flex items-center justify-between gap-3 text-sm font-semibold text-[#BEF70A]">
          Source {number}
          <button type="button" popoverTarget={id} popoverTargetAction="hide" className="rounded-full bg-white/10 px-3 py-2 text-white">Close</button>
        </span>
        {name}
        <span className="mt-4 flex flex-wrap gap-5 underline-offset-4">
          {url.startsWith("https://") && <a href={url} target="_blank" rel="noreferrer" className="text-[#BEF70A] underline">Open source</a>}
          <a href={href} className="underline" onClick={() => card.current?.hidePopover()}>All sources</a>
        </span>
      </span>
    </>
  );
}
