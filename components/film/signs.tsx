/* One set of solid signs for the film players (owner, 22 Dec 2026), drawn in the manner of our 400-icon library:
   pause, play and speaker come from its round badges; the rest match them. A sign takes the text colour.
   --sign-cut is the ground showing through it, --sign-2 its second colour. */
const cut = { fill: "none", stroke: "var(--sign-cut, #0d391d)", strokeWidth: 5 };
const line = { fill: "none", strokeWidth: 5.5 };
const two = { fill: "var(--sign-2, #a6e22e)", stroke: "var(--sign-2, #a6e22e)" };
const SIGNS = {
  pause: <><rect x="-17" y="-22" width="12" height="44" rx="2.5" /><rect x="5" y="-22" width="12" height="44" rx="2.5" /></>,
  play: <path d="m-13-21 34 21-34 21Z" />,
  again: <><path {...line} d="M17-13A21 21 0 1 0 21 3" /><path d="M20-25v15H5Z" /></>,
  off: <><path d="M-29-8h11l18-15v46L-18 8h-11Z" /><path {...line} d="m11-9 18 18m0-18L11 9" /></>,
  on: <><path d="M-29-8h11l18-15v46L-18 8h-11Z" /><path {...line} d="M10-9q8 9 0 18M19-18q16 18 0 36" /></>,
  full: <path {...line} d="M-22-8v-14h14M22-8v-14H8M-22 8v14h14M22 8v14H8" />,
  voice: <><rect x="-10" y="-28" width="20" height="33" rx="10" /><path {...line} d="M-19-4a19 19 0 0 0 38 0M0 16v10M-10 26h20" /></>,
  words: <><rect x="-27" y="-20" width="54" height="40" rx="7" /><path {...cut} d="M-16-1h11M5-1h11M-16 9H3" /></>,
  /* the six steps */
  apply: <><path d="M-20-25h27l13 13v37h-40Z" /><path {...cut} d="M-10-7H2M-10 4h20M-10 14h11" /></>,
  agree: <><path d="M-23 9 8-22q3-3 6 0l7 7q3 3 0 6L-10 22h-13Z" /><path {...two} fill="none" strokeWidth="5.5" d="M3 23h21" /></>,
  build: <><rect x="-26" y="-25" width="52" height="50" rx="7" /><path {...cut} strokeWidth="4" d="M-26-11h52" /><path {...cut} d="M-17-18h.1M-9-18h.1" /><path {...cut} strokeWidth="4.5" d="m-5-1-8 7 8 7M5-1l8 7-8 7" /></>,
  book: <><circle r="25" /><path {...cut} d="M0-13V2l9 6" /></>,
  paid: <><circle r="25" /><path {...cut} strokeWidth="4.5" d="M8-8c-2-8-14-7-14 1 0 6 3 9-1 17H9M-10 2H3" /></>,
  review: <><rect x="-25" y="3" width="13" height="21" rx="2.5" /><rect x="-6.5" y="-9" width="13" height="33" rx="2.5" /><rect {...two} x="12" y="-24" width="13" height="48" rx="2.5" /></>,
};
export type SignName = keyof typeof SIGNS;
export function Sign({ n, size = 24 }: { n: SignName; size?: number }) {
  return <svg width={size} height={size} viewBox="-32 -32 64 64" fill="currentColor" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }} aria-hidden="true">{SIGNS[n]}</svg>;
}
