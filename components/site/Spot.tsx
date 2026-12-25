import {
  Brush,
  Chart,
  DocumentText,
  Drop,
  Edit,
  Graph,
  PercentageCircle,
  Profile2User,
  SearchStatus,
  Send2,
  TrendUp,
} from "iconsax-react";
import type { Icon } from "@/components/glyphs";
import { AppWindow, WebsiteCode } from "@/components/jadeed-global/jadeed-icons";

/** Small site glyphs use Iconsax Linear. When a page needs a larger editorial
 * illustration, pass `art` or use EditorialImage. */
const ICON: Record<string, typeof Chart | Icon> = {
  seo: SearchStatus,
  "website-design": WebsiteCode,
  smartphone: AppWindow,
  "google-ads": Graph,
  "enquiry-received": Send2,
  "free-audit": DocumentText,
  signature: Edit,
  "business-growth": TrendUp,
  "monthly-report": Chart,
  "revenue-share": PercentageCircle,
  partnership: Profile2User,
  plumbing: Drop,
  cleaning: Brush,
};

export function Spot({ name, size = 120, className = "", art = false }: { name: string; size?: number; className?: string; art?: boolean }) {
  const Ix = ICON[name];
  if (art || !Ix) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={`/illustrations/icons/${name}.svg`} width={size} height={size} alt="" aria-hidden="true" loading="lazy" decoding="async" className={`block shrink-0 ${className}`} />
    );
  }
  const tile = Math.round(size * 0.6);
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-[12px] bg-[#e6ecdc] text-[#2e7d3c] ${className}`} style={{ width: tile, height: tile }}>
      <Ix size={Math.round(tile * 0.5)} color="currentColor" variant="Linear" />
    </span>
  );
}
