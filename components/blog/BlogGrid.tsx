"use client";

import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon, ArrowRightIcon, SearchIcon } from "@/components/icons";
import { BlogCover } from "@/components/blog/BlogCover";

const PAGE_SIZE = 12;

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  category: string;
  readingTime: string;
  date: string;
  dateLabel: string;
};

export function BlogGrid({ posts, topics, featuredSlug }: { posts: PostSummary[]; topics: string[]; featuredSlug: string }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = posts.filter((p) => {
    const text = `${p.title} ${p.category} ${p.excerpt}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  // Skip the spotlight in the default feed, but keep it discoverable in every search and topic.
  const browsing = topic === "All" && !words.length && sort === "newest";
  const results = matches.filter((post) =>
    (!browsing || post.slug !== featuredSlug) && (topic === "All" || post.category === topic),
  );
  if (sort === "oldest") results.reverse();
  if (sort === "title") results.sort((a, b) => a.title.localeCompare(b.title, "en"));
  const visible = results.slice(0, limit);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-3">
        <label className="flex h-11 min-w-0 flex-1 basis-64 items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 text-sm focus-within:border-[#BEF70A]">
          <HugeiconsIcon icon={SearchIcon} size={17} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search articles"
            placeholder="Search articles"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setLimit(PAGE_SIZE); }}
            className="min-w-0 flex-1 bg-transparent text-white outline-none"
          />
        </label>
        <select
          aria-label="Sort articles"
          value={sort}
          onChange={(e) => { setSort(e.target.value); setLimit(PAGE_SIZE); }}
          className="h-11 rounded-full border border-white/20 bg-transparent px-4 text-sm text-white"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>
      <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
        {["All", ...topics].map((t) => {
          const checked = topic === t;
          const count = t === "All" ? matches.length : matches.filter((p) => p.category === t).length;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={checked}
              onClick={() => { setTopic(t); setLimit(PAGE_SIZE); }}
              className={`min-h-[40px] rounded-full border px-3.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BEF70A] ${
                checked ? "border-[#BEF70A] bg-[#BEF70A] text-[#0B1F12]" : "border-white/[0.08] bg-white/[0.05] text-white/78 hover:bg-white/[0.09]"
              }`}
            >
              {t} <span className="opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      <p role="status" className="mt-5 text-sm text-white/70">
        {results.length === 0 ? "No results for these filters." : (
          <>Showing {visible.length + Number(browsing)} of {results.length + Number(browsing)}{browsing ? " including the featured article" : ""}</>
        )}
      </p>
      {results.length === 0 && (
        <button type="button" onClick={() => { setTopic("All"); setQuery(""); setLimit(PAGE_SIZE); }} className="mt-2 text-sm font-bold text-[#BEF70A]">Clear filters</button>
      )}
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col rounded-[24px] border border-white/[0.08] bg-white/[0.05] p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.09]">
            <BlogCover post={post} className="rounded-xl" />
            <p className="mt-4 text-xs font-semibold text-[#BEF70A]">{post.category} · {post.readingTime}</p>
            <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-.02em] group-hover:text-[#BEF70A]">{post.title}</h3>
            <p className="mb-5 mt-2 line-clamp-3 text-sm leading-6 text-white/68">{post.excerpt}</p>
            <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-4 text-[13px]">
              <time dateTime={post.date} className="text-white/58">{post.dateLabel}</time>
              <span className="inline-flex items-center gap-1 font-bold text-[#BEF70A]">
                Read <HugeiconsIcon icon={ArrowRightIcon} size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
      {limit < results.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setLimit((previous) => previous + PAGE_SIZE)}
            className="rounded-full bg-[#BEF70A] px-6 py-3 text-sm font-bold text-[#0B1F12] hover:bg-white"
          >
            Load more articles
          </button>
        </div>
      )}
    </div>
  );
}
