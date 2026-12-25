"use client";

import { useState } from "react";

type Video = {
  title: string;
  channel: string;
  /** Channel avatar saved from the channel's own YouTube page: /screenshots/yt-ch-<avatar>.webp */
  avatar: string;
  thumb?: string;
  /** A YouTube Short: shown in its own 9:16 reel frame, never letterboxed. */
  short?: boolean;
};

/** Official videos from the company being discussed, served by YouTube. */
export const VIDEOS: Record<string, Video> = {
  WpCeu4ezaeI: { title: "How to improve your local ranking on Google", channel: "Google Business Profile", avatar: "gbp", thumb: "yt-WpCeu4ezaeI-frame" },
  STLeSj_hc6I: { title: "Service area and hybrid businesses", channel: "Google Business Profile", avatar: "gbp" },
  "FIV-WKNeYx8": { title: "Guide to conversion measurement", channel: "Google Ads", avatar: "ads" },
  vOPz2s7qm4A: { title: "Get a 26% boost in Google Ads conversions", channel: "Google Ads", avatar: "ads", thumb: "yt-vOPz2s7qm4A-short", short: true },
  SfC27XgelgE: { title: "SEO for Google Images", channel: "Google Search Central", avatar: "search" },
};

function PlayMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 68 48" aria-hidden="true" className={className}>
      <path fill="#ff0000" d="M66.52 7.74a8.5 8.5 0 0 0-6-6C55.24.33 34 .33 34 .33s-21.24 0-26.52 1.41a8.5 8.5 0 0 0-6 6C.07 13.03.07 24 .07 24s0 10.97 1.41 16.26a8.5 8.5 0 0 0 6 6C12.76 47.67 34 47.67 34 47.67s21.24 0 26.52-1.41a8.5 8.5 0 0 0 6-6C67.93 34.97 67.93 24 67.93 24s0-10.97-1.41-16.26Z" />
      <path fill="#ffffff" d="M27.2 34.2 44.9 24 27.2 13.8v20.4Z" />
    </svg>
  );
}

function Avatar({ video, size }: { video: Video; size: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/screenshots/yt-ch-${video.avatar}.webp`} alt="" width={88} height={88} className={`${size} shrink-0 rounded-full bg-[#ffffff] object-cover`} />
  );
}

/** Nothing from the YouTube player loads until the reader presses play, and it never autoplays. */
export function VideoEmbed({ id }: { id: string }) {
  const [on, setOn] = useState(false);
  const video = VIDEOS[id];
  if (!video) return null;
  const player = (
    <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
  );
  const thumb = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/screenshots/${video.thumb ?? `yt-${id}`}.webp`} alt="" width={video.short ? 720 : 1280} height={video.short ? 1280 : 720} loading="lazy" className="h-full w-full object-cover" />
  );
  const watchUrl = video.short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;

  if (video.short) {
    return (
      <figure className="surface my-10 flex flex-col items-center gap-5 rounded-2xl p-3 sm:flex-row sm:items-center sm:gap-8 sm:p-4">
        <div className="relative aspect-[9/16] w-full max-w-[300px] shrink-0 overflow-hidden rounded-[18px] bg-[#0b1f10] shadow-[0_18px_40px_-18px_rgba(11,31,16,0.45)]">
          {on ? player : (
            <button type="button" onClick={() => setOn(true)} aria-label={`Play YouTube Short: ${video.title}`} className="group absolute inset-0 h-full w-full cursor-pointer text-left" style={{ fontFamily: "Roboto, Arial, sans-serif" }}>
              {thumb}
              <PlayMark className="absolute left-1/2 top-1/2 h-11 w-[62px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] to-transparent px-3.5 pb-4 pt-14 text-[#ffffff]">
                <span className="flex items-center gap-2">
                  <Avatar video={video} size="h-7 w-7" />
                  <span className="truncate text-[13px] font-medium">@{video.channel.replace(/\s+/g, "")}</span>
                </span>
              </span>
            </button>
          )}
        </div>
        <figcaption className="w-full max-w-[300px] px-1 pb-1 text-center sm:max-w-none sm:text-left">
          <span className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#4b5246]">YouTube Short</span>
          <span className="mt-2 block text-[19px] font-medium leading-snug text-[#0b1f10]">{video.title}</span>
          <span className="mt-3 flex items-center justify-center gap-2.5 sm:justify-start">
            <Avatar video={video} size="h-8 w-8" />
            <span className="text-[14px] text-[#4b5246]">{video.channel}</span>
          </span>
          <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-[14px] text-[#1f5a2c] underline underline-offset-4">Watch on YouTube</a>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="surface my-10 rounded-2xl p-2 sm:p-3">
      <div className="relative aspect-video overflow-hidden rounded-[10px] bg-[#e6ecdc]">
        {on ? player : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${video.title}`} className="group absolute inset-0 h-full w-full cursor-pointer text-left" style={{ fontFamily: "Roboto, Arial, sans-serif" }}>
            {thumb}
            <span className="absolute inset-x-0 top-0 flex items-center gap-3 bg-gradient-to-b from-[rgba(0,0,0,0.82)] to-transparent px-3 pb-8 pt-3 text-[#ffffff] sm:px-4">
              <Avatar video={video} size="h-9 w-9" />
              <span className="min-w-0">
                <span className="block truncate text-[14px] font-medium sm:text-[17px]">{video.title}</span>
                <span className="block truncate text-[12px] opacity-85">{video.channel}</span>
              </span>
            </span>
            {/* YouTube's own play mark, so readers recognise it as a YouTube video. */}
            <PlayMark className="absolute left-1/2 top-1/2 h-12 w-[68px] -translate-x-1/2 -translate-y-1/2" />
            <span className="absolute bottom-3 left-3 rounded-md bg-[rgba(0,0,0,0.75)] px-3 py-1.5 text-[12.5px] font-medium text-[#ffffff]">Watch on YouTube</span>
          </button>
        )}
      </div>
      <figcaption className="px-2 pb-1 pt-3 text-[13.5px] leading-relaxed text-[#4b5246]">
        {video.title}. Video by {video.channel} on{" "}
        <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="text-[#1f5a2c] underline underline-offset-4">YouTube</a>.
      </figcaption>
    </figure>
  );
}
