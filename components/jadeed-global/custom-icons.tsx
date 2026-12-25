/* Jadeed spot icons: ink outline with flat green fills, drawn on a 48 grid. */
import type { ReactNode } from "react";
/* the drawn set used by the card libraries; the header menus use Iconsax Linear (MegaPanel.tsx) */
export type NavIcon = "start" | "grow" | "website" | "seo" | "creative" | "software" | "ai" | "bi" | "furniture" | "interior" | "curtains" | "removals" | "cleaning" | "beauty";

/* Rules: live area 4..44 on both axes (same optical size), one outline weight, three fills
   (deep = the focal part, sage = body, cream = secondary), one accent at most, no hairline detail. */
const G = "#6f9a82", S = "#d5e4da", C = "#f7e3c6", W = "#fff", I = "#1f2b23";
const spark = (x: number, y: number) => <path fill={W} d={`M${x} ${y - 5}Q${x + .9} ${y - .9} ${x + 5} ${y}Q${x + .9} ${y + .9} ${x} ${y + 5}Q${x - .9} ${y + .9} ${x - 5} ${y}Q${x - .9} ${y - .9} ${x} ${y - 5}Z`} />;

export const customIcons: Record<NavIcon, ReactNode> = {
  website: <><path d="M20 35l-2 8h12l-2-8" fill={C} /><path d="M14 43h20" /><rect x="4" y="6" width="40" height="29" rx="4" fill={W} /><path d="M4 14v-4a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v4z" fill={S} /><rect x="10" y="20" width="13" height="9" rx="2" fill={G} /><path d="M29 21h9M29 28h6" /></>,
  seo: <><rect x="4" y="8" width="32" height="34" rx="4" fill={W} /><path d="M4 16v-4a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v4z" fill={C} /><path d="M10 24h8M10 31h6" /><path d="M35 35l3-3 6 6a2.1 2.1 0 0 1-3 3z" fill={G} /><circle cx="29" cy="27" r="10" fill={S} /><path d="M24 26a5 5 0 0 1 4-4" stroke={W} /></>,
  creative: <><rect x="4" y="9" width="33" height="34" rx="4" fill={W} /><circle cx="13" cy="19" r="3.5" fill={C} /><path d="M4 37l10-10 9 9 5-5 9 9a4 4 0 0 1-4 3H8a4 4 0 0 1-4-4z" fill={S} /><path d="M38 5a3.5 3.5 0 0 1 5 5L29 25l-7 2 2-7z" fill={G} /><path d="M34 9l5 5" /></>,
  software: <><rect x="4" y="7" width="31" height="26" rx="4" fill={S} /><path d="M12 15l-3 5 3 5M20 15l3 5-3 5" /><rect x="24" y="16" width="20" height="28" rx="5" fill={W} /><rect x="29" y="23" width="10" height="7" rx="2" fill={G} /><path d="M31 37h6" /></>,
  ai: <><path d="M24 14V9" /><circle cx="24" cy="7" r="3" fill={G} /><rect x="4" y="23" width="6" height="11" rx="3" fill={G} /><rect x="38" y="23" width="6" height="11" rx="3" fill={G} /><rect x="8" y="14" width="32" height="29" rx="10" fill={S} /><rect x="13" y="21" width="22" height="15" rx="7" fill={W} /><path d="M19 27v2M29 27v2" strokeWidth="3.4" /></>,
  bi: <><rect x="4" y="6" width="40" height="37" rx="5" fill={W} /><rect x="10" y="28" width="7" height="9" rx="1.5" fill={C} /><rect x="20.5" y="23" width="7" height="14" rx="1.5" fill={S} /><rect x="31" y="18" width="7" height="19" rx="1.5" fill={G} /><path d="M10 20l9-7 6 3 12-6M31 10h6v6" /></>,
  start: <><path d="M18 28l-9 5v8l11-6M30 28l9 5v8l-11-6" fill={G} /><path d="M20 36c0 4 2 6 4 8 2-2 4-4 4-8z" fill={C} /><path d="M24 4c9 7 11 19 6 32H18C13 23 15 11 24 4z" fill={W} /><circle cx="24" cy="19" r="5" fill={S} /></>,
  grow: <><path d="M24 31V17" /><path d="M24 24C12 25 6 18 6 10c11-1 18 4 18 14z" fill={S} /><path d="M24 19c0-11 7-16 18-15 0 9-6 16-18 15z" fill={G} /><path d="M13 31h22l-3 13H16z" fill={C} /></>,
  furniture: <><path d="M12 36v7M36 36v7" /><path d="M9 26V13a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v13" fill={S} /><path d="M4 25a5 5 0 0 1 10 0v4h20v-4a5 5 0 0 1 10 0v9a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={G} /></>,
  interior: <><path d="M8 20v23h32V20L24 7z" fill={W} /><path d="M4 23L24 5l20 18" /><rect x="13" y="26" width="9" height="8" rx="1.5" fill={S} /><path d="M27 43V28a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v15" fill={G} /></>,
  curtains: <><rect x="8" y="10" width="32" height="33" rx="2" fill={C} /><path d="M24 10v33" /><path d="M8 10h13c0 12-4 19-9 21 3 4 4 8 4 12H8zM40 10H27c0 12 4 19 9 21-3 4-4 8-4 12h8z" fill={G} /><rect x="4" y="5" width="40" height="6" rx="3" fill={S} /></>,
  removals: <><rect x="4" y="9" width="26" height="27" rx="4" fill={S} /><path d="M13 9v10l4-3 4 3V9" fill={C} /><path d="M30 18h7l7 9v7a2 2 0 0 1-2 2H30z" fill={G} /><circle cx="13" cy="37" r="5.5" fill={W} /><circle cx="35" cy="37" r="5.5" fill={W} /></>,
  cleaning: <><path d="M18 19v-6h9v6" fill={C} /><path d="M12 5h17a4 4 0 0 1 4 4v4H18l-2 4h-4z" fill={G} /><path d="M27 13c0 4 2 6 5 7" /><path d="M16 19h13c4 2 5 5 5 9v11a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4V28c0-4 1-7 5-9z" fill={S} /><rect x="16" y="28" width="13" height="9" rx="2" fill={W} /><path d="M38 6l5-2M39 10h5M38 14l5 2" /></>,
  beauty: <><path d="M17 33L38 5c3 5 1 11-3 15l-12 17z" fill={W} /><path d="M31 33L10 5c-3 5-1 11 3 15l12 17z" fill={W} /><circle cx="13" cy="37" r="7" fill={G} /><circle cx="35" cy="37" r="7" fill={G} /><circle cx="13" cy="37" r="2.6" fill={W} /><circle cx="35" cy="37" r="2.6" fill={W} /><circle cx="24" cy="24" r="2.4" fill={C} /></>,
};

export function CustomIcon({ name, size = 44 }: { name: NavIcon; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={I} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{customIcons[name]}</svg>;
}
