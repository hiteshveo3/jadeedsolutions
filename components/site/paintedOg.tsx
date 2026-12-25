/* Share image (1200×630) in the painted-banner style (19 Dec 2026). Used by opengraph-image files
   and the dev preview. The renderer ignores SVG "slice", so the left drawing keeps its 400:360 ratio
   and is shifted left so only its right part shows. */
import { ImageResponse } from "next/og";
import { BANNER as c, BannerArtLeft, BannerArtRight, type BannerMotif } from "@/components/site/PaintedBanner";

export const paintedOgSize = { width: 1200, height: 630 };

export function paintedOgImage({ motif, title, kicker = "" }: { motif: BannerMotif; title: string; kicker?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: c.bg, color: c.ink, fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", left: -400, bottom: 0, width: 700, height: 630, display: "flex" }}>
          <BannerArtLeft motif={motif} width={700} height={630} />
        </div>
        <div style={{ position: "absolute", right: 0, top: 120, width: 330, height: 283, display: "flex" }}>
          <BannerArtRight motif={motif} width={330} height={283} />
        </div>
        <div style={{ position: "absolute", left: 340, right: 360, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
          {kicker && <div style={{ fontSize: 26, color: c.lime, marginBottom: 18 }}>{kicker.slice(0, 50)}</div>}
          <div style={{ fontSize: 54, lineHeight: 1.1, letterSpacing: -1 }}>{title.slice(0, 90)}</div>
        </div>
        <div style={{ position: "absolute", left: 340, right: 360, bottom: 44, display: "flex", justifyContent: "center", alignItems: "center", gap: 12, fontSize: 24, color: c.soft }}>
          <div style={{ width: 34, height: 34, borderRadius: 17, background: c.lime, color: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>J</div>
          Jadeed Solutions
        </div>
      </div>
    ),
    paintedOgSize,
  );
}
