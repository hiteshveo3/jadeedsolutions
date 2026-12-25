/* Small custom line drawings for the Start staircase and the growth process (9 Dec 2026).
   One system: 40 × 40 viewBox, 1.5 stroke, round joins, currentColor for lines, var(--fill) for
   soft fills. Decorative: every drawing sits beside a visible text label, so all are aria-hidden. */
import type { ReactNode } from "react";

function G({ children, size = 40 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}
const F = "var(--fill, #e6ecdc)";

/* ---------- Start: skill to business ---------- */
export const StartGlyphs = {
  // a set square and a pencil: the trade skill
  skill: <G><path d="M9 31V11l20 20H9Z" fill={F} /><path d="M13 27v-5l5 5h-5Z" /><path d="m24 9 7 7-11 11-4 1 1-4L28 13" /><path d="m26 11 3 3" /></G>,
  // a plan document with a tick: the business set-up
  foundation: <G><path d="M11 7h13l6 6v20H11V7Z" fill={F} /><path d="M24 7v6h6" /><path d="M15 18h10M15 22h7" /><path d="m15.5 27.5 2 2 4-4" /></G>,
  // a small website: header, hero block, button
  website: <G><rect x="6" y="9" width="28" height="22" rx="3" fill={F} /><path d="M6 14h28" /><circle cx="9.5" cy="11.5" r=".6" fill="currentColor" /><path d="M10 19h11M10 23h7" /><rect x="10" y="26" width="7" height="2.5" rx="1.25" fill="currentColor" stroke="none" /><rect x="24" y="18" width="7" height="9" rx="1.5" /></G>,
  // a search field and an incoming enquiry
  customers: <G><rect x="5" y="8" width="22" height="8" rx="4" fill={F} /><circle cx="10" cy="12" r="2" /><path d="m11.5 13.5 1.5 1.5" /><path d="M15 12h8" /><path d="M14 21h19a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-12l-4 3v-3h-3a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z" /><path d="M17 25.5h12" /></G>,
  // a calendar with a booked day
  bookings: <G><rect x="7" y="9" width="26" height="24" rx="3" fill={F} /><path d="M7 15h26M13 6v5M27 6v5" /><rect x="21" y="20" width="7" height="6" rx="1.5" fill="currentColor" stroke="none" /><path d="M12 21h4M12 26h4" /></G>,
  // a rising step line inside a loop: improvement that keeps going
  growth: <G><path d="M31 13a13 13 0 1 0 2 9" /><path d="m33 8 0 6-6 0" /><path d="m13 25 5-5 4 3 6-7" /><path d="M24 16h4v4" /></G>,
};

/* ---------- Process: seven stages ---------- */
export const ProcessGlyphs = {
  discover: <G size={24}><circle cx="17" cy="17" r="9" fill={F} /><path d="m24 24 8 8" /><path d="M13 19v-3M17 19v-6M21 19v-2" /></G>,
  build: <G size={24}><rect x="5" y="8" width="30" height="24" rx="3" fill={F} /><path d="M5 14h30" /><path d="m16 20-3.5 3.5L16 27M24 20l3.5 3.5L24 27" /></G>,
  attract: <G size={24}><circle cx="20" cy="20" r="3" fill="currentColor" stroke="none" /><path d="M13 13a10 10 0 0 0 0 14M27 13a10 10 0 0 1 0 14" /><path d="M8.5 8.5a16 16 0 0 0 0 23M31.5 8.5a16 16 0 0 1 0 23" /></G>,
  convert: <G size={24}><path d="M7 9h20a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H15l-6 5v-5H7a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3Z" fill={F} /><path d="m12 16.5 3 3 6-6" /><path d="M33 17v12a3 3 0 0 1-3 3H19" /></G>,
  manage: <G size={24}><path d="M8 12h24M8 20h24M8 28h24" /><circle cx="14" cy="12" r="3" fill={F} /><circle cx="26" cy="20" r="3" fill={F} /><circle cx="18" cy="28" r="3" fill={F} /></G>,
  measure: <G size={24}><path d="M7 32h27" /><rect x="10" y="22" width="5" height="10" rx="1" fill={F} /><rect x="18" y="16" width="5" height="16" rx="1" fill={F} /><rect x="26" y="10" width="5" height="22" rx="1" fill={F} /><path d="m9 16 8-6 6 3 9-7" /></G>,
  improve: <G size={24}><path d="M30 14a11 11 0 1 0 1.5 8" /><path d="M31 7v7h-7" /><path d="m15 21 3.5 3.5L25 18" /></G>,
};
