"use client";
/* Hero film (19 Dec 2026): a silent 12-second loop, one job from search to booked visit.
   Source project: OneDrive/Documents/Video Toolkit/jadeed-hero-v3. The poster is the film's first
   frame, so the start does not jump. It pauses off screen, has a pause button (WCAG 2.2.2), and
   people who ask for reduced motion or save data get a still picture instead. */
import { Pause, Play } from "@/components/glyphs";
import { useEffect, useRef, useState } from "react";
import { ic } from "./ui";

export function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false); // paused by the visitor
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || saveData) {
      held.current = true;
      setStill(true);
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !held.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    held.current = !v.paused;
    setStill(false);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className="relative aspect-[6/5] overflow-hidden rounded-[28px] bg-[#e6ecdc] lg:max-h-[calc(100svh-104px)] lg:w-full lg:rounded-r-none">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        width={1440}
        height={1200}
        poster="/hero/job-film-start.webp"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/hero/job-film-mobile.mp4" type="video/mp4" media="(max-width: 700px)" />
        <source src="/hero/job-film.webm" type="video/webm" />
        <source src="/hero/job-film.mp4" type="video/mp4" />
      </video>
      {still && <img src="/hero/job-film-still.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />}
      <span className="tint-tag absolute left-4 top-4 rounded-full px-2.5 py-0.5 text-[13px] font-medium" aria-hidden="true">Example</span>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the film" : "Play the film"}
        className="absolute bottom-2 right-2 grid h-11 w-11 place-items-center rounded-full bg-[#fff] text-[#0b1f10] transition-colors duration-200 hover:bg-[#e6ecdc] lg:bottom-5 lg:right-5"
      >
        {playing ? <Pause size={20} {...ic} /> : <Play size={20} {...ic} />}
      </button>
      <figcaption className="sr-only">
        Example film without sound: a customer searches for fitted wardrobes, opens a joiner&apos;s website, asks for a quote, and a visit is booked for Tuesday at 9.
      </figcaption>
    </figure>
  );
}
