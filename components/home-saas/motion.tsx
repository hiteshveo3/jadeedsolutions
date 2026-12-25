"use client";
/* One clock for the page's small scenes (motion brief M04, 21 Dec 2026). A scene starts when it comes on
   screen, plays ONCE, then rests on its finished picture with a Replay button. It never moves while off
   screen or paused (typing included). A tap on one of its own controls stops it there. People who ask for
   reduced motion, now or later in the visit, see the finished picture straight away. */
import { Pause, Play, Refresh2 } from "@/components/glyphs";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import s from "./saas.module.css";

const Ctx = createContext<{ paused: boolean; reduced: boolean; toggle: () => void }>({ paused: false, reduced: false, toggle: () => {} });

export function MotionRoot({ children, light }: { children: ReactNode; light?: boolean }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => { setReduced(mq.matches); if (mq.matches) setPaused(true); };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return <Ctx.Provider value={{ paused, reduced, toggle: () => setPaused((p) => !p) }}><div className={light ? `${s.root} ${s.light}` : s.root} data-paused={paused || undefined}>{children}</div></Ctx.Provider>;
}

export function PauseButton({ className = "" }: { className?: string }) {
  const { paused, toggle } = useContext(Ctx);
  const Icon = paused ? Play : Pause;
  return <button type="button" onClick={toggle} className={`${s.pause} ${className}`} aria-label={paused ? "Play animations" : "Pause animations"}><Icon size={18} variant="Linear" color="currentColor" aria-hidden="true" /></button>;
}

/* The page-wide pause state, for scenes that are real video. */
export function useMotion() { return useContext(Ctx); }

export type Scene = ReturnType<typeof useScene>;

/* Steps through `times` (ms per step) once while visible, then rests on `rest`, the finished picture. */
export function useScene(times: number[], rest: number) {
  const { paused, reduced } = useContext(Ctx);
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [step, setStep] = useState(0);
  const [round, setRound] = useState(0);
  const [moves, setMoves] = useState(0);
  const [mode, setMode] = useState<"run" | "done" | "held">("run");
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduced) { setStep(rest); setMode("done"); return; }
    if (paused) { if (!started.current) setStep(rest); return; }
    if (!seen || mode !== "run") return;
    const t = window.setTimeout(() => {
      started.current = true;
      setMoves((m) => m + 1);
      if (step >= times.length - 1) { setStep(rest); setMode("done"); } else setStep(step + 1);
    }, times[step]);
    return () => window.clearTimeout(t);
  }, [step, seen, paused, reduced, mode, rest, times]);
  const replay = () => { started.current = true; setRound((r) => r + 1); setMoves((m) => m + 1); setStep(0); setMode("run"); };
  const pick = (i: number) => { started.current = true; setStep(i); setMode("held"); };
  return { ref, step, round, n: moves, pick, setN: pick, replay, done: mode !== "run" || reduced, live: mode === "run" && !paused && !reduced && seen };
}

/* Pause while a scene plays; Replay once it has finished or been stopped by a tap. Hidden for reduced
   motion, where the finished picture is the whole story. */
export function SceneButton({ scene, className = "" }: { scene: Scene; className?: string }) {
  const { reduced, paused } = useContext(Ctx);
  if (reduced) return null;
  if (scene.done) {
    return <button type="button" onClick={scene.replay} className={`${s.pause} ${className}`} aria-label="Replay the example"><Refresh2 size={18} variant="Linear" color="currentColor" aria-hidden="true" /></button>;
  }
  return <PauseButton className={className} key={String(paused)} />;
}
