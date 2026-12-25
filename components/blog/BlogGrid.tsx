"use client";

import { useEffect, useRef, useState } from "react";
import { PostCard, type PostCardData } from "@/components/blog/PostCard";
import { PaintedBanner, motifForTopic, topicLine } from "@/components/site/PaintedBanner";

export type PostSummary = PostCardData;

const STEP = 6;

/** Topic filter, article cards, and "Show more" six at a time. Every card stays in the HTML
 *  (hidden, not removed), so search engines and Ctrl+F-style tools still reach all the links. */
export function BlogGrid({ posts, topics, pick }: { posts: PostSummary[]; topics: string[]; pick?: { topic: string } }) {
  const [topic, setTopic] = useState("All");
  const [limit, setLimit] = useState(STEP);
  const focusAt = useRef<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const visible = topic === "All" ? posts : posts.filter((p) => p.category === topic);
  const shown = Math.min(limit, visible.length);

  // A topic chosen elsewhere on the page (the topic row under the banner).
  useEffect(() => {
    if (!pick) return;
    setTopic(pick.topic);
    setLimit(STEP);
  }, [pick]);

  // After "Show more", move the keyboard to the first new card; its button may be gone.
  useEffect(() => {
    if (focusAt.current === null) return;
    grid.current?.querySelectorAll<HTMLElement>("a")[focusAt.current]?.focus({ preventScroll: true });
    focusAt.current = null;
  }, [limit]);

  return (
    <div>
      <div role="radiogroup" aria-label="Filter by topic" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {["All", ...topics].map((t) => {
          const checked = topic === t;
          const count = t === "All" ? posts.length : posts.filter((p) => p.category === t).length;
          return (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => {
                setTopic(t);
                setLimit(STEP);
              }}
              className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[15px] font-normal transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1f10] ${
                checked ? "bg-[#143c1f] text-[#f4f7ee]" : "bg-[#ffffff] text-[#0b1f10] hover:bg-[#e6ecdc]"
              }`}
            >
              {t} <span className={checked ? "text-[#c9d4c5]" : "text-[#5a6156]"}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* The chosen topic gets its own painted banner (19 Dec 2026). */}
      {topic !== "All" && (
        <div className="mt-7">
          <PaintedBanner as="h3" compact motif={motifForTopic(topic)} eyebrow={`${visible.length} ${visible.length === 1 ? "article" : "articles"}`} title={topic} lead={topicLine(topic)} />
        </div>
      )}

      <div ref={grid} className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((post, i) => (
          <div key={post.slug} hidden={i >= shown}>
            <PostCard post={post} />
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        <p className="text-[14px] text-[#5a6156]" aria-live="polite">
          Showing {shown} of {visible.length} {visible.length === 1 ? "article" : "articles"}
        </p>
        {shown < visible.length && (
          <>
            <span aria-hidden="true" className="h-[3px] w-40 overflow-hidden rounded-full bg-[#d9e3cc]">
              <span className="block h-full rounded-full bg-[#2e7d3c]" style={{ width: `${(shown / visible.length) * 100}%` }} />
            </span>
            <button
              type="button"
              onClick={() => {
                focusAt.current = shown;
                setLimit(limit + STEP);
              }}
              className="inline-flex h-12 items-center rounded-[10px] border border-[#c9d0c2] bg-[#ffffff] px-6 text-[15px] font-medium text-[#0b1f10] transition-colors hover:border-[#0b1f10] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b1f10]"
            >
              Show more articles
            </button>
          </>
        )}
      </div>
    </div>
  );
}
