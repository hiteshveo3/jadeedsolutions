"use client";
/* The "i" button: opens one explainer film over the page, in the shape that fits the screen. */
import { useRef, useState } from "react";
import { InfoCircle } from "@/components/glyphs";
import { filmFile, films, pickShape, type FilmId, type Shape } from "./films";
import s from "./films.module.css";

export function FilmButton({ film, className }: { film: FilmId; className?: string }) {
  const box = useRef<HTMLDialogElement>(null);
  const [shape, setShape] = useState<Shape | null>(null);
  const { title, time } = films[film];
  const open = () => { setShape(pickShape()); box.current?.showModal(); };
  return (
    <div className={className ? `${s.wrap} ${className}` : s.wrap}>
      <button type="button" className={s.info} onClick={open} aria-haspopup="dialog">
        <i><InfoCircle size={22} variant="Linear" color="currentColor" aria-hidden="true" /></i>
        <span><b>{title}</b><small>Watch · {time}</small></span>
      </button>
      {/* Closing removes the video, so the sound stops with it. */}
      <dialog ref={box} className={s.box} aria-label={title} /* React bubbles these: keep them from closing a panel this button sits in. */
        onCancel={(e) => e.stopPropagation()} onClose={(e) => { e.stopPropagation(); setShape(null); }} onClick={(e) => e.target === box.current && box.current?.close()}>
        {shape && (
          <div className={s.in} data-shape={shape}>
            <button type="button" className={s.close} onClick={() => box.current?.close()} aria-label="Close video">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <video src={filmFile(film, shape, "mp4")} poster={filmFile(film, shape, "jpg")} controls autoPlay playsInline />
          </div>
        )}
      </dialog>
    </div>
  );
}
