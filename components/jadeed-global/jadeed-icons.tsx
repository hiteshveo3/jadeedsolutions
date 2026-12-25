/* Jadeed's own icons, for what Iconsax does not have (rocket, megaphone) or does not show clearly at 22px
   (Discover, Devices, Android and TableLamp were compared). All of them follow Iconsax Linear: 24 grid,
   one 1.5 stroke, round ends, one clear object, no small decoration. Colour comes from the text
   colour around them (menu green #2e7d3c, lime on dark), as in the phone navigation.
   Owner, 22 Dec 2026: the first four are his IHR Dream drawings, copied path for path; the rest were
   chosen after his verdict on every menu icon. Look for an Iconsax or IHR drawing before adding one. */
import type { GlyphProps, Icon } from "@/components/glyphs";

function make(d: string): Icon {
  const Drawn = ({ size = 24, color, className, style }: GlyphProps) => (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color ?? "currentColor"} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} style={{ flexShrink: 0, ...style }} aria-hidden="true">
      <path d={d} />
    </svg>
  );
  return Drawn;
}

/* IHR Dream, unchanged. */
export const HomeCleaning = make("M3 10.8q0-1.9 1.55-3.1l5.3-4.23a3.4 3.4 0 0 1 4.3 0l5.3 4.23Q21 8.9 21 10.8v6.45Q21 21.5 16.75 21.5h-9Q3 21.5 3 17.25ZM12 8.75q.75 3.5 4.25 4.25-3.5.75-4.25 4.25Q11.25 13.75 7.75 13 11.25 12.25 12 8.75Z");
export const Sofa = make("M4.5 10V8q0-4 4-4h7q4 0 4 4v2M12 4v6.25M6.5 13.75h11v-1.5a2.25 2.25 0 0 1 4.5 0v3.5Q22 19 18.75 19H5.25Q2 19 2 15.75v-3.5a2.25 2.25 0 0 1 4.5 0ZM5.5 19v2m13-2v2");
export const Curtains = make("M2 3.5h20M3.5 3.5V21H9q-.5-5-3-8.5 4-3 4-9m-6.5 9H6M20.5 3.5V21H15q.5-5 3-8.5-4-3-4-9m6.5 9H18");
export const Spa = make("M12 18C6.75 13 7 8 12 3c5 5 5.25 10 0 15ZM8.55 10Q5.7 8 2 8.5C2 16 6 20.5 12 20.5S22 16 22 8.5q-3.7-.5-6.55 1.5M12 18v2.5");

/* IHR Dream's tap with a longer stem under the handle (owner: "the T's leg is too short"). */
export const Plumbing = make("M2 9v6.75M2 10.25h4q1-2 3.5-2h2q2.5 0 3.5 2h1.5q5 0 5 4.75v.75H17v-.25q0-1.5-1.5-1.5H15q-1 2-3.5 2h-2q-2.5 0-3.5-2H2M10.5 8.25v-6M6.75 2.25h7.5M20.9 20.35a1.65 1.65 0 0 1-3.3 0q0-.85 1.65-2.35 1.65 1.5 1.65 2.35Z");

/* Trades */
/** Interior design, London: a floor lamp and an armchair in the Sofa's own lines. */
export const Lounge = make("M4.2 2.5h1.6q.75 0 .95.7L8 7.75H2L3.25 3.2q.2-.7.95-.7ZM5 7.75v13.5M3.25 21.25h3.5M11 13.25V11.5q0-2.5 2.5-2.5h3q2.5 0 2.5 2.5v1.75M11 16.5h8v-1.25a1.5 1.5 0 0 1 3 0v2.25q0 2.25-2.25 2.25h-9.5Q8 19.75 8 17.5v-2.25a1.5 1.5 0 0 1 3 0ZM10.25 19.75v1.5m9.5-1.5v1.5");
/** Interior design, Dubai: a pendant lamp over a table. */
export const Dining = make("M12 2v4.25M9.9 6.25h4.2q.75 0 1 .7L16.75 11.75H7.25L8.9 6.95q.25-.7 1-.7ZM2.5 16h19M5.25 16v5.75M18.75 16v5.75");

/* Partnership */
/** Start your business. */
export const Rocket = make("M7.25 13.25Q9.25 3.5 20 2.25q1.9-.2 1.75 1.75-1.25 10.75-11 12.75ZM17.75 8.25a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM8.75 9H6.5q-1.25 0-1.9 1L2.5 13.25h4.75M15 15.25v2.25q0 1.25-1 1.9l-3.25 2.1v-4.75M6.25 16.5Q3.25 17 2.5 21.5q4.5-.75 5-3.75");
/** Our approach. */
export const Compass = make("M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10ZM16.25 7.75 14.1 13.3q-.25.6-.85.85L7.75 16.25 9.9 10.7q.25-.6.85-.85Z");

/* Capabilities */
/** SEO and AI search: a lens with a rising line and a sparkle, so it does not read as the header's Search button. */
export const SearchGrowth = make("M13.2 2.15A9.5 9.5 0 1 0 20.85 9.8M22 22l-2-2M15.25 10.75l-3.45 3.45-1.6-2.4L7 15M18.5 1.75Q19.05 4.7 22 5.25 19.05 5.8 18.5 8.75 17.95 5.8 15 5.25 17.95 4.7 18.5 1.75Z");
/** Advertising. */
export const Megaphone = make("M9.75 6.75 16.6 3.1Q19 1.9 19 4.6v11.8q0 2.7-2.4 1.5L9.75 14.25M9.75 6.75H6.25a3.75 3.75 0 0 0 0 7.5h3.5ZM6.5 14.25l1 5q.4 2 2.1 2 2 0 1.6-2.1l-.8-4.55M21.5 8q1.1 2.5 0 5");
/** Website development: Iconsax's Code window with larger, straight brackets. */
export const WebsiteCode = make("M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7ZM2.25 8h19.5M9.25 12.25 6.5 15l2.75 2.75M14.75 12.25 17.5 15l-2.75 2.75");
/** Software and apps: a window and a phone. */
export const AppWindow = make("M10.5 18.25H6q-4 0-4-4v-6.5q0-4 4-4h9.5q4 0 4 3.25M2 8.5h11M15.75 9.5h3.5Q22 9.5 22 12.25v6.5q0 2.75-2.75 2.75h-3.5Q13 21.5 13 18.75v-6.5q0-2.75 2.75-2.75ZM16.9 18.4h1.2");
/** AI and automation. */
export const Robot = make("M8 8.25h8q4 0 4 4v4.5q0 4-4 4H8q-4 0-4-4v-4.5q0-4 4-4ZM12 8.25v-2.5M13.5 4.25a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM2 12.75v3.5M22 12.75v3.5M9 12.25v1.25M15 12.25v1.25M9.25 16.75q2.75 1.75 5.5 0");
/** Free growth check: Iconsax's clipboard with the Grow arrow. */
export const GrowthCheck = make("M10 6h4c2 0 2-1 2-2 0-2-1-2-2-2h-4C9 2 8 2 8 4s1 2 2 2ZM16 4.02c3.33.18 5 1.41 5 5.98v6c0 4-1 6-6 6H9c-5 0-6-2-6-6v-6c0-4.56 1.67-5.8 5-5.98M16.25 11.5l-4.2 4.2-1.6-2.4-3.2 3.2M14.25 11.5h2v2");
