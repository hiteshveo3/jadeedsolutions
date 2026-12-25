"use client";
/* One video as a picture with a play sign: press it and the film opens over the page, in the shape that fits the
   screen, and stops when it closes. Nothing is downloaded before that except the picture. */
import { useRef, useState, type ReactNode } from "react";
import { Play } from "@/components/glyphs";
import { pickShape, type Shape } from "./films";
import s from "./films.module.css";
import c from "./videoCard.module.css";

type Props = { title: string; time: string; src: Partial<Record<Shape, string>>; poster: string; alt: string; tall?: boolean; lang?: string; className?: string; children?: ReactNode };

export function VideoCard({ title, time, src, poster, alt, tall, lang, className = "", children }: Props) {
  const box = useRef<HTMLDialogElement>(null);
  const [shape, setShape] = useState<Shape | null>(null);
  const open = () => {
    const want = pickShape();
    setShape(src[want] ? want : ((Object.keys(src) as Shape[])[0] ?? null));
    box.current?.showModal();
  };
  return (
    <div className={className}>
      <button type="button" className={c.pic} data-tall={tall || undefined} onClick={open} aria-haspopup="dialog" aria-label={`Watch: ${title}, ${time}${lang ? `, in ${lang}` : ""}`}>
        <img src={poster} alt={alt} width={tall ? 720 : 1920} height={tall ? 1280 : 1080} loading="lazy" decoding="async" />
        <span className={c.bar}><i><Play size={20} aria-hidden="true" /></i><span>{time}{lang && ` · ${lang}`}</span></span>
      </button>
      {children}
      <dialog ref={box} className={s.box} aria-label={title} onClose={() => setShape(null)} onClick={(e) => e.target === box.current && box.current?.close()}>
        {shape && (
          <div className={s.in} data-shape={shape}>
            <button type="button" className={s.close} onClick={() => box.current?.close()} aria-label="Close video">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <video src={src[shape]} controls autoPlay playsInline />
          </div>
        )}
      </dialog>
    </div>
  );
}
