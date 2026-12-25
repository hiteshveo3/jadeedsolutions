import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ButtonLink, JsonLd } from "@/components/site/ui";
import { siteConfig } from "@/lib/site";
import { LESSONS_ADDED, getLesson, lessons } from "@/lib/videos";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => lessons.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = getLesson((await params).slug);
  if (!l) return {};
  const url = `${siteConfig.url}/videos/${l.slug}`;
  return {
    title: { absolute: l.seoTitle }, description: l.summary, alternates: { canonical: url },
    openGraph: { type: "video.other", title: l.title, description: l.summary, url, images: [{ url: l.poster, width: 720, height: 1280, alt: l.posterAlt }], videos: [{ url: l.src, width: 720, height: 1280, type: "video/mp4" }] },
  };
}

export default async function LessonPage({ params }: Props) {
  const l = getLesson((await params).slug);
  if (!l) notFound();
  const url = `${siteConfig.url}/videos/${l.slug}`;
  const others = lessons.filter((x) => x.slug !== l.slug);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "VideoObject", "@id": `${url}#video`, name: l.title, description: l.summary, thumbnailUrl: [`${siteConfig.url}${l.poster}`],
        contentUrl: `${siteConfig.url}${l.src}`, uploadDate: `${LESSONS_ADDED}T09:00:00+05:00`, duration: `PT${l.seconds}S`, inLanguage: "ur", transcript: l.english.join(" "), publisher: { "@id": `${siteConfig.url}/#organization` },
      }} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Videos", href: "/videos" }, { label: l.title }]} />
      <article className="container max-w-[1100px] pb-16 pt-6 sm:pb-24 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <video src={l.src} poster={l.poster} controls playsInline preload="metadata" width={720} height={1280} lang="ur" aria-label={`${l.title}, in Urdu`} className="mx-auto block aspect-[9/16] h-auto w-full max-w-[340px] rounded-[16px] bg-[#103a20]" />
            <p className="mt-3 text-center text-[14px] text-[#5a6156]">{l.seconds} seconds · spoken in Urdu</p>
          </div>
          <div>
            <h1 className="text-[34px] sm:text-[44px]">{l.title}</h1>
            <p className="mt-4 text-[18px] leading-[1.6] text-[#4a544a]">{l.summary}</p>
            <h2 className="mt-10 text-[26px]">In English</h2>
            {l.english.map((p) => <p key={p} className="mt-4 text-[17px] leading-[1.7]">{p}</p>)}
            <details className="mt-8 border-t border-[#e3e7dc] pt-4">
              <summary className="flex min-h-11 cursor-pointer items-center text-[17px] font-medium text-[#2e7d3c]">Read it in Roman Urdu</summary>
              <div lang="ur-Latn">{l.urdu.map((p) => <p key={p} className="mt-3 text-[17px] leading-[1.7]">{p}</p>)}</div>
            </details>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="/tools/growth-check">Check your own business</ButtonLink>
              {others.map((o) => <Link key={o.slug} href={`/videos/${o.slug}`} className="inline-flex min-h-11 items-center text-[#2e7d3c] underline underline-offset-4">Next: {o.title}</Link>)}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
