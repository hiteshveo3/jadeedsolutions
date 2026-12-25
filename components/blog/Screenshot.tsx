import { VideoEmbed } from "@/components/blog/VideoEmbed";
import { Visual, hasVisual } from "@/components/blog/Visual";
import shots from "@/lib/screenshots.json";
import { NegativeKeywordFunnel3D } from "@/components/blog/NegativeKeywordFunnel3D";

type Shot = { title: string; url: string; w: number; h: number; m?: number[] };

/** Our own 3D illustrations (made for Jadeed, no brand logos, no invented figures), with the official source linked. */
const ILLUSTRATIONS: Record<string, { file: string; alt: string; caption: string; source: { label: string; url: string } }> = {
  "3d-google-business-profile": {
    file: "google-business-profile-3d",
    alt: "A phone showing a local business listing with photos, star rating, call, directions and website buttons, surrounded by a map pin, opening hours, photos and reviews",
    caption: "What a customer sees before your website: photos, rating, hours, reviews and one-tap call or directions.",
    source: { label: "Google Business Profile", url: "https://business.google.com/" },
  },
  "3d-negative-keywords": {
    file: "negative-keywords-3d",
    alt: "A green funnel lets the right searches roll on to a local shop while a shield turns the wrong searches into a bin",
    caption: "Negative keywords keep the wrong searches out, so your budget only pays for people who could become customers.",
    source: { label: "Google Ads Help: negative keywords", url: "https://support.google.com/google-ads/answer/2453972" },
  },
};

/** A real screenshot of the page being discussed, with its source linked. Unaltered apart from framing. */
export function Screenshot({ id }: { id: string }) {
  if (id.startsWith("yt-")) return <VideoEmbed id={id.slice(3)} />;
  if (hasVisual(id)) return <Visual id={id} />;
  const art = ILLUSTRATIONS[id];
  if (art) {
    return (
      <figure className="surface my-10 rounded-2xl p-2 sm:p-3">
        {id === "3d-negative-keywords" ? (
          <NegativeKeywordFunnel3D fallback={`/illustrations/${art.file}.webp`} alt={art.alt} />
        ) : (
          <picture>
            <source media="(max-width: 640px)" srcSet={`/illustrations/${art.file}-m.webp`} width={768} height={512} />
            <img src={`/illustrations/${art.file}.webp`} width={1536} height={1024} loading="lazy" alt={art.alt} className="block h-auto w-full rounded-[10px]" />
          </picture>
        )}
        <figcaption className="px-2 pb-1 pt-3 text-[13.5px] leading-relaxed text-[#4b5246]">
          {art.caption} {id === "3d-negative-keywords" ? "3D animation" : "Illustration"} by Jadeed Solutions. Source:{" "}
          <a href={art.source.url} target="_blank" rel="noopener noreferrer" className="text-[#1f5a2c] underline underline-offset-4">{art.source.label}</a>.
        </figcaption>
      </figure>
    );
  }
  const shot = (shots as Record<string, Shot>)[id];
  if (!shot) return null;
  const host = new URL(shot.url).hostname.replace(/^www\./, "");
  const google = /(^|\.)(google|web\.dev)/.test(host);
  return (
    <figure className="surface my-10 rounded-2xl p-2 sm:p-3">
      <a href={shot.url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-[10px] bg-[#ffffff]">
        <picture>
          {shot.m && <source media="(max-width: 640px)" srcSet={`/screenshots/${id}-m.webp`} width={shot.m[0]} height={shot.m[1]} />}
          <img src={`/screenshots/${id}.webp`} width={shot.w} height={shot.h} loading="lazy" alt={`Screenshot: ${shot.title}`} className="block h-auto w-full" />
        </picture>
      </a>
      <figcaption className="px-2 pb-1 pt-3 text-[13.5px] leading-relaxed text-[#4b5246]">
        {shot.title}. Source:{" "}
        <a href={shot.url} target="_blank" rel="noopener noreferrer" className="text-[#1f5a2c] underline underline-offset-4">{host}</a>, captured 19 December 2026.
        {google && " Google is a trademark of Google LLC."}
      </figcaption>
    </figure>
  );
}
