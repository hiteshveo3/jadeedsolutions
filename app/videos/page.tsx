import type { Metadata } from "next";
import Link from "next/link";
import { VideoCard } from "@/components/films/VideoCard";
import { filmFile, films } from "@/components/films/films";
import { Breadcrumbs, JsonLd, PageHero, Section, SectionHeader } from "@/components/site/ui";
import { siteConfig } from "@/lib/site";
import { filmPages, lessons } from "@/lib/videos";

const title = "Videos: how it works, and short lessons";
const description = "Short films on how a Jadeed Growth Partnership works, plus one-minute lessons for business owners in Urdu, each with an English transcript.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/videos` },
  openGraph: { title, description, url: `${siteConfig.url}/videos`, images: [{ url: "/films/1-16x9.jpg", width: 1920, height: 1080, alt: "How a Jadeed Solutions partnership works" }] },
};

const minutes = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function VideosPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: title, itemListElement: lessons.map((l, i) => ({ "@type": "ListItem", position: i + 1, name: l.title, url: `${siteConfig.url}/videos/${l.slug}` })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Videos" }]} />
      <PageHero eyebrow="Videos" title="See it, instead of reading it." lead="Short films on how we work with service businesses, and one-minute lessons any owner can use." compact />

      <Section tone="green" labelledBy="lessons-heading">
        <SectionHeader id="lessons-heading" eyebrow="Short lessons" title="Big ideas for business owners, in about a minute." lead="Spoken in Urdu. Every lesson has a full English transcript on its own page." />
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:max-w-[820px]">
          {lessons.map((l) => (
            <li key={l.slug}>
              <VideoCard title={l.title} time={minutes(l.seconds)} src={{ "9x16": l.src }} poster={l.poster} alt={l.posterAlt} tall lang="Urdu">
                <h3 className="mt-4 text-[22px]"><Link href={`/videos/${l.slug}`} className="text-[#0b1f10] hover:text-[#2e7d3c]">{l.title}</Link></h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-[#4a544a]">{l.summary}</p>
              </VideoCard>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="films-heading">
        <SectionHeader id="films-heading" eyebrow="The partnership" title="How working with us really goes." lead="Ten short films in English. Each one sits beside the page that explains the same thing in writing." />
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filmPages.map(({ id, href, page }) => (
            <li key={id}>
              <VideoCard title={films[id].title} time={films[id].time} src={{ "16x9": filmFile(id, "16x9", "mp4"), "4x5": filmFile(id, "4x5", "mp4"), "9x16": filmFile(id, "9x16", "mp4") }} poster={filmFile(id, "16x9", "jpg")} alt="">
                <h3 className="mt-4 text-[20px]">{films[id].title}</h3>
                <p className="mt-1 text-[15px]"><Link href={href} className="inline-flex min-h-11 items-center text-[#2e7d3c] underline underline-offset-4">Read it instead: {page}</Link></p>
              </VideoCard>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
