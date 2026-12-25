"use client";
/* The shared header on the homepage. Its colour comes from the section under it (jadeed-global/useBarTone.ts);
   it starts clear, because the first screen is the dark film. Only the light preview needs a tone of its own. */
import { useEffect, useState } from "react";
import { GlobalHeader } from "@/components/jadeed-global/GlobalHeader";
import s from "./saas.module.css";

const FILM = { paint: "rgb(13, 57, 29)", clear: true };

export function SaasHeader({ home }: { home: string }) {
  const [tone, setTone] = useState<"pale" | "paleHero">();
  useEffect(() => {
    /* Light version: ink text throughout, clear at the top, hero sage while the hero is under it. */
    const read = () => {
      const el = document.getElementById("deep");
      if (!el?.dataset.light || el.getBoundingClientRect().top <= 64) setTone(undefined);
      else setTone(window.scrollY > 24 ? "paleHero" : "pale");
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => { window.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, []);
  return <div className={s.headTone} data-tone={tone}><GlobalHeader home={home} startTone={FILM} /></div>;
}
