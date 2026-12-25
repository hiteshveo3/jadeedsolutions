/* Jadeed explainer films. Source: Video Toolkit/jadeed-films-10 (re-encode from there, do not edit here).
   Each film has three shapes in /public/films: 16x9 (landscape), 4x5 (tablet upright), 9x16 (phone). */
export const films = {
  "how-it-works": { n: 1, title: "How a partnership works", time: "4:05" },
  pricing: { n: 2, title: "Does this job count?", time: "1:37" },
  services: { n: 3, title: "A customer’s evening", time: "1:09" },
  "no-promises": { n: 4, title: "What we can’t promise", time: "0:42" },
  leaving: { n: 5, title: "If you leave", time: "0:45" },
  independent: { n: 6, title: "Your name on the van", time: "0:47" },
  "alpha-movers": { n: 7, title: "The client had a better idea", time: "0:41" },
  reporting: { n: 8, title: "Five minutes a week", time: "0:42" },
  fit: { n: 9, title: "Is this for you?", time: "0:51" },
  team: { n: 10, title: "Who you’d work with", time: "0:33" },
} as const;

export type FilmId = keyof typeof films;
export type Shape = "16x9" | "4x5" | "9x16";

export const pickShape = (): Shape =>
  window.innerWidth >= window.innerHeight ? "16x9" : window.innerWidth / window.innerHeight <= 0.65 ? "9x16" : "4x5";

export const filmFile = (id: FilmId, shape: Shape, ext: "mp4" | "jpg") => `/films/${films[id].n}-${shape}.${ext}`;

/* The 43-second overview film (21 Dec 2026), shown on /how-it-works: Video Toolkit/hero-3d-run/out, copied unchanged to /public/hero/run-v1.
   Masters: hero-run-16x9.mp4 (no burned-in captions, despite the name of its sibling), hero-run-4x5.mp4 and
   hero-run-9x16.mp4 (captions in the picture). Film #1 and the homepage hero stay as they were (owner, 21 Dec). */
export type FilmDef = {
  title: string;
  src: Partial<Record<Shape, string>>;
  poster: Partial<Record<Shape, string>>;
  captions?: Partial<Record<Shape, string>>;
  transcript?: readonly string[];
};

/* The Sports Garments app guide on /our-approach (2:18, phone cut only, captions in the picture). */
export const runFilm = {
  title: "Jadeed Solutions in 43 seconds",
  src: { "16x9": "/hero/run-v1/hero-run-16x9-clean.mp4", "4x5": "/hero/run-v1/hero-run-4x5.mp4", "9x16": "/hero/run-v1/hero-run-9x16.mp4" },
  poster: { "16x9": "/hero/run-v1/poster-16x9.webp", "4x5": "/hero/run-v1/poster-4x5.webp", "9x16": "/hero/run-v1/poster-9x16.webp" },
  /** Only the wide cut is clean; the upright cuts carry their captions in the picture. */
  captions: { "16x9": "/hero/run-v1/hero-run.en.vtt" } as Partial<Record<Shape, string>>,
  /** The narration, word for word (hero-3d-run/script.txt). */
  transcript: [
    "Every day, people look for what you do. But too many of them never reach you.",
    "So we build the path.",
    "A website that makes it easy to say yes.",
    "A page for every area you cover.",
    "Posts that keep your name in sight.",
    "And every call, every message, every form, in one place.",
    "You quote. You do the work. You get paid.",
    "Then we take an agreed share, only from paid work we help bring in. No paid job, no share.",
    "We can't promise sales. We promise the work.",
    "Run a service business? Apply for a Growth Partnership, at jadeedsolutions.com.",
  ],
} as const;
