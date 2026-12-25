/* Two one-minute lessons in Urdu (owner, 22 Dec 2026: the domino film and the ones like it belong on the site).
   Drawn 3D films, no photos. Full English transcripts are on /videos/<slug>. */
import { VideoCard } from "@/components/films/VideoCard";
import { lessons } from "@/lib/videos";
import { SectionHead, section, wrap } from "./ui";

export function ShortLessons() {
  return (
    <section id="lessons" className={section} aria-labelledby="h-lessons">
      <div className={wrap}>
        <SectionHead id="h-lessons" eyebrow="Short lessons" title="One minute," accent="one idea to use today." intro="Spoken in Urdu, with the full words in English on each page." link={{ href: "/videos", label: "All videos" }} />
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:gap-x-10">
          {lessons.map((l) => (
            <li key={l.slug}>
              <VideoCard title={l.title} time={`${Math.floor(l.seconds / 60)}:${String(l.seconds % 60).padStart(2, "0")}`} src={{ "9x16": l.src }} poster={l.poster} alt={l.posterAlt} tall lang="Urdu" className="lg:grid lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:items-center lg:gap-8">
                <div className="mt-3 lg:mt-0">
                  <h3 className="text-[17px] leading-[1.3] sm:text-[24px]">{l.title}</h3>
                  <p className="mt-2 hidden text-[16px] leading-[1.6] text-[#4a544a] sm:block">{l.summary}</p>
                  <a href={`/videos/${l.slug}`} className="mt-1 inline-flex min-h-11 items-center text-[15px] text-[#2e7d3c] underline underline-offset-4">Read it in English</a>
                </div>
              </VideoCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
