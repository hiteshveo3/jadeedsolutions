"use client";
/* "From application to booked jobs" (20 Dec 2026): the narrated film beside its six steps.
   Source project: OneDrive/Documents/Video Toolkit/jadeed-films-hina/film2 (picture from jadeed-booked-jobs-v1). It starts silent with captions
   when it fills the screen; one press starts it again with sound. Upright screens get the 4:5 cut.
   Owner, 22 Dec 2026: "only the film on the screen, sticky on every device, like Bexford's calculator".
   The stage is one screen tall and holds while its track scrolls; useImmersive hides the header, tab bar and
   AI button. The film's own corner colour is painted behind it, so it fills any screen shape without bars.
   Reduced motion and save-data visitors see the picture until they press play.
   The earlier canvas version stays in HowItWorks.tsx. */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { fits, lineAt } from "@/components/film/captions";
import { Sign, type SignName } from "@/components/film/signs";
import { section, wrap, TextLink } from "./ui";
import { useImmersive } from "@/components/jadeed-global/useQuietBars";
import styles from "./booked.module.css";

/* The same film in the voice the visitor likes (owner, 22 Dec 2026). Each voice has its own cut, because the picture
   moves on the spoken word. To add one: put its files in dir and its times here (at = where a step starts, from = where
   its part of the film begins). The first is the default. */
type Voice = { id: string; name: string; about: string; dir: string; end: number; apply: number; at: number[]; from: number[] };
const VOICES: Voice[] = [
  { id: "hina", name: "Hina", about: "Slower, with pauses", dir: "/hero/booked-jobs-v2/", end: 129.4, apply: 124.8, at: [10.55, 26.4, 36.05, 46.55, 60.7, 108.5], from: [0, 26.2, 35.8, 46.25, 60.5, 108.3] },
  { id: "alice", name: "Alice", about: "British, a little quicker", dir: "/hero/booked-jobs/", end: 113, apply: 108.3, at: [9.1, 22.8, 31.35, 40.4, 52.2, 94.9], from: [0, 22.6, 31.1, 40.1, 52, 94.7] },
];
const KEEP = "jadeed-film-voice";
const TALL = "(max-aspect-ratio: 1/1)"; // keep in step with booked.module.css
/* tab name, title, copy */
const chapters = [
  ["Apply", "Tell us which jobs you want", "Share your service area and the work you’d like more of. Selected applicants get a written assessment."],
  ["Agree", "Agree on the terms", "We put the work, our rate and which payments count in writing before we start."],
  ["Build", "Help customers find you", "We build your website, run local search and social campaigns, and track where enquiries come from."],
  ["Book", "Turn enquiries into bookings", "You agree a price and time with the customer. We link the booking to the search or campaign that brought them to you."],
  ["Paid", "We’re paid after you are", "An enquiry, a booking or an unpaid invoice has no fee. Our share applies when the customer pays you."],
  ["Review", "See which jobs paid off", "Your monthly statement shows our share of eligible payments. Every quarter we review what worked and what to change."],
] as const;
/* The bar gives each step the same width, whatever its length, so all six names fit on a phone.
   Its position runs from 0 to 6: the step, then how far through it we are. */
const N = chapters.length;
const partEnd = (v: Voice, i: number) => v.from[i + 1] ?? v.end;
const stepAt = (v: Voice, t: number) => Math.max(0, v.from.findLastIndex((x) => t >= x));
const toBar = (v: Voice, t: number) => { const i = stepAt(v, t); return i + Math.min(1, (t - v.from[i]) / (partEnd(v, i) - v.from[i])); };
const toTime = (v: Voice, u: number) => { const i = Math.min(N - 1, Math.floor(u)); return Math.min(v.end - 0.1, v.from[i] + (u - i) * (partEnd(v, i) - v.from[i])); };
const sign = (tab: string) => tab.toLowerCase() as SignName;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function BookedJobs() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const edge = useRef<HTMLCanvasElement>(null);
  const poster = useRef<HTMLImageElement>(null);
  const carry = useRef<{ t: number; play: boolean } | null>(null); // across a turn of the phone
  const video = useRef<HTMLVideoElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const held = useRef(true); // true once the visitor has paused, or never asked for motion
  const menu = useRef<HTMLDivElement>(null);
  const [voice, setVoice] = useState(VOICES[0]);
  const [choosing, setChoosing] = useState(false);
  const [near, setNear] = useState(false);
  const [file, setFile] = useState("");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [sound, setSound] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [cue, setCue] = useState("");
  const [ended, setEnded] = useState(false);
  const [apply, setApply] = useState(false);
  const [failed, setFailed] = useState(false);
  useImmersive(track, !failed);

  useEffect(() => {
    const box = stage.current!, v = video.current!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    held.current = matchMedia("(prefers-reduced-motion: reduce)").matches || !!saveData;
    const tall = matchMedia(TALL);
    const pick = () => {
      if (v.currentTime > 0) carry.current = { t: v.currentTime, play: !v.paused };
      setFile(tall.matches ? "film-4x5" : "film-16x9");
    };
    pick();
    try { const kept = VOICES.find((x) => x.id === localStorage.getItem(KEEP)); if (kept) setVoice(kept); } catch {}
    tall.addEventListener("change", pick);
    const load = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); load.disconnect(); }
    }, { rootMargin: "300px" });
    const view = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio < 0.5) v.pause();
      else if (!held.current && v.muted && !v.ended) v.play().catch(() => {});
    }, { threshold: [0, 0.5] });
    load.observe(box);
    if (poster.current?.complete && poster.current.naturalWidth) paint(poster.current); // loaded before React was ready
    view.observe(box);
    return () => { load.disconnect(); view.disconnect(); tall.removeEventListener("change", pick); };
  }, []);

  /* the film is only fetched once the section is close */
  useEffect(() => {
    const v = video.current!;
    if (!near || !file) return;
    const track = v.textTracks[0];
    track.mode = "hidden";
    const r = stage.current!.getBoundingClientRect();
    if (!held.current && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) > r.height * 0.5) v.play().catch(() => {});
  }, [near, file, voice]);

  /* the voice list closes on Escape, on a press elsewhere, and when focus leaves it */
  useEffect(() => {
    if (!choosing) return;
    menu.current?.querySelector<HTMLElement>("[aria-checked=true]")?.focus();
    const away = (e: Event) => { if (!menu.current?.contains(e.target as Node)) setChoosing(false); };
    const key = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") { setChoosing(false); menu.current?.querySelector("button")?.focus(); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("focusin", away); document.removeEventListener("keydown", key); };
  }, [choosing]);

  /* smooth progress bar while it plays */
  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const tick = () => { sync(); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, voice]);

  /* the corner colour of the picture on show, behind the whole stage */
  const paint = (from: CanvasImageSource) => edge.current?.getContext("2d")?.drawImage(from, 0, 0, 4, 4, 0, 0, 2, 2);
  const sync = () => {
    const v = video.current!, t = v.currentTime;
    if (v.readyState > 1) paint(v);
    if (range.current) {
      const u = toBar(voice, t);
      range.current.value = String(u);
      rail.current?.style.setProperty("--u", u.toFixed(3));
      range.current.setAttribute("aria-valuetext", `${clock(t)} of ${clock(voice.end)}, ${chapters[Math.min(N - 1, Math.floor(u))][0]}`);
    }
    /* one line, always: a cue too long for this picture is shown in two short parts */
    const w = v.clientWidth, upright = matchMedia(TALL).matches;
    const size = upright ? Math.min(26, Math.max(15, w * 0.041)) : Math.max(15, w * 0.02);
    setCue(lineAt(v.textTracks[0]?.activeCues?.[0] as VTTCue | undefined, t, fits(w * 0.92 - size * 1.5, size)));
    if (time.current) time.current.textContent = clock(t);
    setStep(stepAt(voice, t));
    setApply(t >= voice.apply);
    setEnded(v.ended);
  };
  const play = () => { held.current = false; setNear(true); video.current!.play().catch(() => {}); };
  const seek = (t: number) => { const v = video.current!; v.currentTime = t; sync(); };
  const resume = () => {
    const from = carry.current, v = video.current!;
    carry.current = null;
    if (!from) return;
    v.currentTime = from.t;
    if (from.play) v.play().catch(() => {});
  };
  const toggle = () => {
    const v = video.current!;
    if (v.paused || v.ended) play();
    else { held.current = true; v.pause(); }
  };
  const mute = (on: boolean) => { video.current!.muted = !on; setSound(on); };
  const listen = () => { mute(true); if (video.current!.currentTime > 3) seek(0); play(); };
  /* same place in the story, new voice, with sound: that is what the visitor asked for */
  const speak = (next: Voice) => {
    setChoosing(false);
    menu.current?.querySelector("button")?.focus();
    try { localStorage.setItem(KEEP, next.id); } catch {}
    const v = video.current!;
    if (next.id !== voice.id) {
      const t = carry.current?.t ?? v.currentTime;
      carry.current = { t: v.ended || t < 3 ? 0 : toTime(next, toBar(voice, t)), play: true };
      flushSync(() => { setNear(true); setVoice(next); });
    }
    mute(true);
    play();
  };
  const full = () => {
    const box = stage.current!, v = video.current! as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.();
  };

  return (
    <section id="how" aria-labelledby="h-how" className={`${section} scroll-mt-24`}>
      <div className={wrap}>
        <div className={styles.head}>
          <div>
            <p className={styles.kicker}>How it works</p>
            <h2 id="h-how">From application to <span>booked jobs.</span></h2>
            <p className={styles.intro}>See how a Friday appointment can lead to a paid project.</p>
          </div>
          <TextLink href="/how-it-works" label="Full process" />
        </div>
      </div>

      {/* The film alone on the screen, on every device: it holds in place for a moment while the page scrolls. */}
      <div className={styles.track} ref={track} data-failed={failed || undefined}>
        <div className={styles.stage} ref={stage} role="group" aria-label="The film">
          <canvas ref={edge} className={styles.edge} width={2} height={2} aria-hidden="true" />
          <div className={styles.cell}>
            <div className={styles.screen}>
              <picture>
                <source media={TALL} srcSet={`${voice.dir}poster-4x5.webp`} />
                <img ref={poster} onLoad={(e) => { if (!video.current?.currentTime) paint(e.currentTarget); }} src={`${voice.dir}poster-16x9.webp`} alt="A clock showing Friday at 10 am" width={1920} height={1080} loading="lazy" decoding="async" />
              </picture>
              <video
                ref={video}
                data-on={started}
                aria-label="How a Growth Partnership works, from application to a paid job"
                src={near && file ? `${voice.dir}${file}.mp4` : undefined}
                muted
                playsInline
                preload="metadata"
                onClick={toggle}
                onLoadedMetadata={resume}
                onPlaying={() => setStarted(true)}
                onSeeked={() => { setStarted(true); sync(); }}
                onPlay={() => setPlaying(true)}
                onPause={() => { setPlaying(false); sync(); }}
                onEnded={() => { held.current = true; sync(); }}
                onError={() => { if (near) setFailed(true); }}
              >
                <track key={voice.id} kind="captions" srcLang="en" label="English" src={`${voice.dir}captions.en.vtt`} />
              </video>
              {!started && !playing && (
                <button type="button" className={styles.big} aria-label="Play the film with sound" onClick={listen}><Sign n="play" size={36} /></button>
              )}
              {captions && cue && <p className={styles.caption} aria-hidden="true"><span>{cue}</span></p>}
              {apply && <a href="/apply?from=home&service=partnership" rel="noreferrer" className={styles.apply} aria-label="Apply for a partnership" />}
            </div>
          </div>
          <div className={styles.panel}>
            <button type="button" className={`${styles.round} ${styles.play}`} aria-label={ended ? "Play the film again" : playing ? "Pause the film" : "Play the film"} onClick={toggle}><Sign n={ended ? "again" : playing ? "pause" : "play"} /></button>
            <div className={styles.steps}>
              <ol className={styles.tabs}>
                {chapters.map(([tab, title], i) => (
                  <li key={tab}>
                    <button type="button" aria-current={step === i ? "step" : undefined} data-done={i < step || undefined} aria-label={`${title}, ${clock(voice.at[i])}`} onClick={() => { seek(voice.at[i]); play(); }}><Sign n={sign(tab)} size={26} />{tab}</button>
                  </li>
                ))}
              </ol>
              <div className={styles.rail} ref={rail}>
                {chapters.map(([tab], i) => <i key={tab} style={{ "--i": i } as CSSProperties} aria-hidden="true"><b /></i>)}
                <span className={styles.knob} aria-hidden="true" />
                <input ref={range} type="range" min={0} max={N} step={0.01} defaultValue={0} aria-label="Position in the film" onChange={(e) => seek(toTime(voice, Number(e.target.value)))}
                  onKeyDown={(e) => { const by = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (by) { e.preventDefault(); seek(Math.max(0, Math.min(voice.end - 0.1, video.current!.currentTime + by))); } }} />
              </div>
            </div>
            <span className={styles.time}><b ref={time}>0:00</b> / {clock(voice.end)}</span>
            <div className={styles.voice} ref={menu}>
              <button type="button" className={styles.pick} aria-haspopup="menu" aria-expanded={choosing} aria-label={`Voice: ${voice.name}. Change the voice`} onClick={() => setChoosing(!choosing)}><Sign n="voice" /><span>{voice.name}</span></button>
              {choosing && (
                <div role="menu" aria-label="Choose a voice" className={styles.voices} onKeyDown={(e) => {
                  const by = { ArrowDown: 1, ArrowUp: -1 }[e.key];
                  if (!by) return;
                  e.preventDefault();
                  const all = [...e.currentTarget.querySelectorAll("button")];
                  all[(all.indexOf(document.activeElement as HTMLButtonElement) + by + all.length) % all.length]?.focus();
                }}>
                  {VOICES.map((x) => (
                    <button key={x.id} type="button" role="menuitemradio" aria-checked={x.id === voice.id} onClick={() => speak(x)}><i aria-hidden="true" /><span><b>{x.name}</b>{x.about}</span></button>
                  ))}
                </div>
              )}
            </div>
            {sound ? (
              <button type="button" className={styles.round} aria-label="Turn the sound off" onClick={() => mute(false)}><Sign n="on" /></button>
            ) : (
              <button type="button" className={styles.listen} aria-label="Play with sound" onClick={listen}><Sign n="off" /><span>Play with sound</span></button>
            )}
            <button type="button" className={styles.round} aria-label="Captions" aria-pressed={captions} onClick={() => setCaptions(!captions)}><Sign n="words" /></button>
            <button type="button" className={styles.round} aria-label="Full screen" onClick={full}><Sign n="full" /></button>
          </div>
        </div>
      </div>

      <div className={wrap}>
        <ol className={styles.list}>
          {chapters.map(([tab, title, copy], i) => (
            <li className={styles.row} key={tab}>
              <button type="button" disabled={failed} aria-label={`${title}, watch from ${clock(voice.at[i])}`} onClick={() => { track.current!.scrollIntoView(); seek(voice.at[i]); play(); }}>
                <span className={styles.num}><Sign n={sign(tab)} size={26} /></span>
                <span>{title}</span>
              </button>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
