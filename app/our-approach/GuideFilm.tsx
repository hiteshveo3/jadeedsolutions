"use client";
/* The Sports Garments guide, played the way the homepage plays its films (owner, 22 Dec 2026): alone on the
   screen, six steps over one bar, sound, captions and full screen. The file is an upright film of a phone on a
   cream ground with its captions in the picture; only the phone is shown here, and the captions are ours.
   Player styles are the homepage film's own (booked.module.css); this page adds the phone and the words beside it. */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Box1, ImportCurve, LoginCurve, Notification, Receipt21, Shop } from "iconsax-react";
import { fits, lineAt } from "@/components/film/captions";
import { Sign } from "@/components/film/signs";
import { useImmersive } from "@/components/jadeed-global/useQuietBars";
import p from "@/components/home-afs/booked.module.css";
import { GUIDE, clock, steps } from "./guide";
import s from "./approach.module.css";

const N = steps.length, END = GUIDE.seconds;
const icons = [ImportCurve, LoginCurve, Shop, Receipt21, Box1, Notification];
const ic = { variant: "Linear" as const, color: "currentColor", "aria-hidden": true };
const lines = steps.flatMap((x) => x.said);

const endOf = (i: number) => steps[i + 1]?.from ?? END;
const stepAt = (t: number) => Math.max(0, steps.findLastIndex((x) => t >= x.from));
/* The bar gives each step the same width: its position runs from 0 to 6. */
const toBar = (t: number) => { const i = stepAt(t); return i + Math.min(1, (t - steps[i].from) / (endOf(i) - steps[i].from)); };
const toTime = (u: number) => { const i = Math.min(N - 1, Math.floor(u)); return Math.min(END - 0.1, steps[i].from + (u - i) * (endOf(i) - steps[i].from)); };
const cueAt = (t: number) => {
  const i = lines.findLastIndex(([from]) => t >= from);
  return i < 0 ? undefined : { startTime: lines[i][0], endTime: lines[i + 1]?.[0] ?? END, text: lines[i][1] };
};

/** The film opens the page; `children` (the page's heading) follows it. */
export function GuideFilm({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const deep = useRef<HTMLDivElement>(null); // the part of the track where the film fills the screen
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLElement>(null);
  const toggler = useRef<HTMLButtonElement>(null); // keyboard focus follows the visitor to the film
  const held = useRef(true); // true once the visitor has paused, or never asked for motion
  const [near, setNear] = useState(false);
  const [step, setStep] = useState(0);
  const [cue, setCue] = useState("");
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [sound, setSound] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);
  useImmersive(deep, !failed);

  useEffect(() => {
    const box = stage.current!, v = video.current!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    held.current = matchMedia("(prefers-reduced-motion: reduce)").matches || !!saveData;
    const load = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); load.disconnect(); } }, { rootMargin: "300px" });
    const view = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio < 0.5) v.pause();
      else if (!held.current && v.muted && !v.ended) v.play().catch(() => {});
    }, { threshold: [0, 0.5] });
    /* the AI button would sit on the player's own buttons, so it steps aside while the film is on screen */
    const aside = new IntersectionObserver(([e]) => document.documentElement.toggleAttribute("data-guide", e.isIntersecting), { rootMargin: "-60% 0px 0px 0px" });
    load.observe(box);
    view.observe(box);
    aside.observe(box);
    return () => { load.disconnect(); view.disconnect(); aside.disconnect(); document.documentElement.removeAttribute("data-guide"); };
  }, []);

  /* the film is only fetched once it is close; start it if it is already on screen */
  useEffect(() => {
    if (!near || held.current) return;
    const r = stage.current!.getBoundingClientRect();
    if (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) > r.height * 0.5) video.current!.play().catch(() => {});
  }, [near]);

  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const tick = () => { sync(); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);

  const sync = () => {
    const v = video.current!, t = v.currentTime, u = toBar(t);
    if (range.current) {
      range.current.value = String(u);
      rail.current?.style.setProperty("--u", u.toFixed(3));
      range.current.setAttribute("aria-valuetext", `${clock(t)} of ${clock(END)}, ${steps[stepAt(t)].title}`);
    }
    /* one line, always: a long one is shown in two short parts */
    const w = Math.min(stage.current!.clientWidth - 32, 760), size = innerWidth < 700 ? 16 : 20;
    setCue(lineAt(cueAt(t), t, fits(w - size * 1.5, size)));
    if (time.current) time.current.textContent = clock(t);
    setStep(stepAt(t));
    setEnded(v.ended);
  };
  const play = () => { held.current = false; setNear(true); video.current!.play().catch(() => {}); };
  const seek = (t: number) => { video.current!.currentTime = t; sync(); };
  const toggle = () => { const v = video.current!; if (v.paused || v.ended) play(); else { held.current = true; v.pause(); } };
  const mute = (on: boolean) => { video.current!.muted = !on; setSound(on); };
  const listen = () => { mute(true); if (video.current!.currentTime > 3) seek(0); play(); };
  const full = () => {
    const box = stage.current!, v = video.current! as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.();
  };
  const watch = (t: number) => { track.current!.scrollIntoView(); seek(t); play(); toggler.current?.focus({ preventScroll: true }); };
  /* "Watch from" buttons and timestamps further down the page (GuideTranscript.tsx) */
  useEffect(() => {
    const go = (e: Event) => watch((e as CustomEvent<number>).detail);
    window.addEventListener("guide:watch", go);
    return () => window.removeEventListener("guide:watch", go);
  }, []);

  return (
    <>
      <div className={`${p.track} ${s.hold}`} ref={track} data-failed={failed || undefined}>
        <div ref={deep} className={s.deep} aria-hidden="true" />
        <div className={`${p.stage} ${s.opening}`} ref={stage} role="group" aria-label="The guide">
          <div className={s.scene}>
            <div className={s.phoneCell}>
              <span className={s.halo} aria-hidden="true" />
              <div className={s.phone}>
                <img src={GUIDE.poster} alt="The Sports Garments store open in the WooCommerce app on a phone" width={1080} height={1920} fetchPriority="high" />
                <video
                  ref={video}
                  data-on={started}
                  lang="ur"
                  aria-label={`${GUIDE.title}, spoken in Urdu with English captions`}
                  src={near ? GUIDE.src : undefined}
                  muted
                  playsInline
                  preload="metadata"
                  onClick={toggle}
                  onPlaying={() => setStarted(true)}
                  onSeeked={() => { setStarted(true); sync(); }}
                  onPlay={() => setPlaying(true)}
                  onPause={() => { setPlaying(false); sync(); }}
                  onEnded={() => { held.current = true; sync(); }}
                  onError={() => { if (near) setFailed(true); }}
                />
                {!started && !playing && (
                  <button type="button" className={p.big} aria-label="Play the guide with sound" onClick={listen}><Sign n="play" size={36} /></button>
                )}
              </div>
            </div>
            <p className={s.line} aria-hidden="true">{captions && cue && <span>{cue}</span>}</p>
          </div>
          <div className={p.panel}>
            <button ref={toggler} type="button" className={`${p.round} ${p.play}`} aria-label={ended ? "Play the guide again" : playing ? "Pause the guide" : "Play the guide"} onClick={toggle}><Sign n={ended ? "again" : playing ? "pause" : "play"} /></button>
            <div className={p.steps}>
              <ol className={`${p.tabs} ${s.barTabs}`}>
                {steps.map((x, i) => {
                  const Icon = icons[i];
                  return (
                    <li key={x.tab}>
                      <button type="button" aria-current={step === i ? "step" : undefined} data-done={i < step || undefined} aria-label={`${x.title}, ${clock(x.from)}`} onClick={() => { seek(x.from); play(); }}><Icon size={24} {...ic} />{x.tab}</button>
                    </li>
                  );
                })}
              </ol>
              <div className={p.rail} ref={rail}>
                {steps.map((x, i) => <i key={x.tab} style={{ "--i": i } as CSSProperties} aria-hidden="true"><b /></i>)}
                <span className={p.knob} aria-hidden="true" />
                <input ref={range} type="range" min={0} max={N} step={0.01} defaultValue={0} aria-label="Position in the guide" onChange={(e) => seek(toTime(Number(e.target.value)))}
                  onKeyDown={(e) => { const by = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (by) { e.preventDefault(); seek(Math.max(0, Math.min(END - 0.1, video.current!.currentTime + by))); } }} />
              </div>
            </div>
            <span className={p.time}><b ref={time}>0:00</b> / {clock(END)}</span>
            {sound ? (
              <button type="button" className={p.round} aria-label="Turn the sound off" onClick={() => mute(false)}><Sign n="on" /></button>
            ) : (
              <button type="button" className={p.listen} aria-label="Play with sound, in Urdu" onClick={listen}><Sign n="off" /><span>Play in Urdu</span></button>
            )}
            <button type="button" className={p.round} aria-label="English captions" aria-pressed={captions} onClick={() => setCaptions(!captions)}><Sign n="words" /></button>
            <button type="button" className={p.round} aria-label="Full screen" onClick={full}><Sign n="full" /></button>
          </div>
        </div>
      </div>

      {children}
    </>
  );
}
