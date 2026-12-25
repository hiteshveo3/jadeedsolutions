"use client";

import { useRef, useState } from "react";
import { claySubjects } from "./claySubjects";

const campaign = "/images/marketing/jadeed-campaigns";
const sets = [
  {
    name: "Friday posters",
    text: "One Friday message in four colours. Each poster leaves space for the lettering around the person.",
    dir: campaign + "/tgif-art-direction", width: 1080, height: 1350,
    pictures: [
      ["tgif-orange", "TGIF in white above a smiling woman on orange"],
      ["tgif-green", "A woman in a green chair in front of oversized TGIF lettering"],
      ["tgif-dark", "A dark green poster with three lines of lime TGIF lettering"],
      ["tgif-white", "A woman in an orange jumper under orange TGIF lettering"],
    ],
  },
  {
    name: "Everyday scenes",
    text: "Two stories told in pairs. A reply from the garden on a laptop, and a conversation that moves from tablet to phone.",
    dir: "/images/editorial-portraits", width: 1086, height: 1448,
    pictures: [
      ["01-laptop", "Man in a blue jumper looking across the garden with a laptop"],
      ["03-reply", "The same man typing a reply outdoors"],
      ["02-tablet", "Woman reading a message on a tablet"],
      ["04-phone", "The same woman checking her phone"],
    ],
  },
  {
    name: "Studio portraits",
    text: "A quiet studio background keeps the expression, clothes and gestures in focus across a campaign.",
    dir: campaign + "/video-ready-people/4x5", width: 1080, height: 1350,
    pictures: [
      ["found-card-grey", "Woman in a dark blazer holding a tablet"],
      ["smile-standing-card-grey", "Smiling man in a grey overshirt"],
      ["notebook-card-grey", "Woman holding a notebook against her jacket"],
      ["english-smooth-card-grey", "Seated man in a black jumper"],
      ["slate-card-grey", "Man in glasses and a charcoal jacket"],
      ["seated-card-grey", "Seated man leaning forward in a navy jumper"],
    ],
  },
  {
    name: "Friday at ten",
    text: "The same appointment time can mean a design consultation, a garden project, a wardrobe fitting or a house move.",
    dir: "/illustrations/booking-story", width: 1254, height: 1254,
    pictures: [
      ["01-interior", "Interior design"], ["02-garden", "Garden project"],
      ["03-wardrobes", "Fitted wardrobes"], ["04-removals", "Removals"],
    ],
  },
  {
    name: "Clay illustrations",
    text: "A collection of 70 miniatures showing the people, tools and everyday tasks behind local services.",
    dir: "/lab-icons/clay-70", width: 1024, height: 1024, pictures: claySubjects,
  },
];

export function CampaignExamples() {
  const [series, setSeries] = useState(0);
  const [photo, setPhoto] = useState(0);
  const [limit, setLimit] = useState(10);
  const viewer = useRef<HTMLDialogElement>(null);
  const group = sets[series];
  const src = (index: number) => group.dir + "/" + group.pictures[index][0] + ".webp";
  const move = (step: number) => setPhoto(i => (i + step + group.pictures.length) % group.pictures.length);
  const control = "rounded-full px-4 py-3 text-[15px] font-medium focus-visible:outline focus-visible:outline-offset-2";
  return (
    <section id="campaigns" aria-labelledby="campaign-heading" className="scroll-mt-24 bg-[#f4f6ef] py-14 text-[#0b1f10] md:py-20">
      <div className="mx-auto w-[min(1200px,100%-40px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#2e7d3c]">Jadeed studio</p>
            <h2 id="campaign-heading" className="mt-2 text-[clamp(30px,4vw,40px)] leading-tight">Campaign concepts</h2>
          </div>
          <div role="group" aria-label="Choose a series" className="flex flex-wrap gap-2">
            {sets.map((s, i) => (
              <button type="button" key={s.name} aria-pressed={series === i} onClick={() => { setSeries(i); setPhoto(0); setLimit(10); }}
                className={control + (series === i ? " bg-[#143c1f] text-[#ffffff]" : " bg-[#ffffff] text-[#143c1f] hover:bg-[#e6ecdc]")}>{s.name}</button>
            ))}
          </div>
        </div>
        <p aria-live="polite" className="mt-4 max-w-[72ch] text-[17px] leading-relaxed text-[#4a544a]">{group.text}</p>
        <div className={"mt-7 grid grid-cols-2 gap-3 md:gap-5 " + (group.pictures.length > 10 ? "md:grid-cols-5" : group.pictures.length === 6 ? "md:grid-cols-3 lg:grid-cols-6" : "md:grid-cols-4")}>
          {group.pictures.slice(0, limit).map(([file, label], i) => (
            <button type="button" key={file} className="cursor-zoom-in overflow-hidden rounded-2xl bg-[#eaebef] focus-visible:outline-offset-4"
              aria-haspopup="dialog" aria-label={"Enlarge " + label} onClick={() => { setPhoto(i); viewer.current?.showModal(); }}>
              <img alt={label} src={src(i)} width={group.width} height={group.height} loading="lazy" decoding="async" className={group.pictures.length > 10 ? "block h-auto w-full p-4" : "block h-auto w-full"} />
            </button>
          ))}
        </div>
        {limit < group.pictures.length && <button type="button" onClick={() => setLimit(n => n + 10)}
          className={control + " mt-5 bg-[#143c1f] text-[#ffffff]"}>Show 10 more · {limit} of {group.pictures.length}</button>}
        <p className="mt-4 text-sm text-[#4a544a]">People shown in these in-house concepts are fictional, AI-generated models.</p>
        <dialog ref={viewer} aria-label={group.name} className="m-auto w-fit max-w-[94vw] overflow-auto rounded-2xl bg-[#ffffff] p-3 backdrop:bg-[#061c14]/85"
          onKeyDown={e => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1); }
          }} onClick={e => { if (e.target === viewer.current) viewer.current?.close(); }}>
          <div className="flex items-center justify-between gap-2 pb-2">
            <p className="pl-2 text-sm" aria-live="polite">{group.name} · {photo + 1} of {group.pictures.length}</p>
            <button type="button" className={control} onClick={() => viewer.current?.close()}>Close</button>
          </div>
          <img src={src(photo)} loading="lazy" alt={group.pictures[photo][1]} className="mx-auto h-auto max-h-[68dvh] w-auto max-w-full rounded-lg" />
          <div className="mt-2 flex justify-between gap-2">
            <button type="button" className={control + " bg-[#f4f6ef]"} onClick={() => move(-1)}>← Previous</button>
            <button type="button" className={control + " bg-[#143c1f] text-[#ffffff]"} onClick={() => move(1)}>Next →</button>
          </div>
        </dialog>
      </div>
    </section>
  );
}
