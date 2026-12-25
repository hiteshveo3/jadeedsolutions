/* Client-side search over the site index. No library: ~500 documents, ranked in well under a
   millisecond per keystroke.
   - Words are matched exactly, by prefix (as you type), with typos (one or two letters off) and
     inside longer words, in that order of strength.
   - Common words people use for the same thing count too ("cost" finds Pricing, "ppc" finds
     Google Ads), and UK/US spellings are treated as one.
   - Every query word has to match for a full result. If nothing matches every word, the closest
     results are returned with `closest: true`, as AFS Removals does. */
import { TYPE_ORDER, type SearchDoc, type SearchType } from "./types";

const STOP = new Set(["a", "an", "the", "and", "or", "of", "to", "for", "in", "on", "at", "is", "are", "do", "does", "i", "my", "me", "you", "your", "we", "our", "with", "how", "what", "can", "it", "be", "much", "by"]);

/** Each line: words that mean the same thing on this site. */
const SYNONYM_GROUPS = [
  "price pricing cost costs fee fees charge charges rate rates commission percentage expensive cheap budget",
  "website site web webpage websites sites webdesign",
  "seo ranking rank rankings google search organic",
  "ads ad ppc adwords advertising campaigns campaign paid",
  "app apps application applications mobile software",
  "partnership partner partners share revenue profit",
  "contact call phone email whatsapp message talk reach",
  "apply application join start qualify eligibility signup",
  "plumber plumbers plumbing",
  "cleaner cleaners cleaning",
  "joinery joiner furniture kitchen kitchens carpentry",
  "interior interiors designer decor renovation",
  "removals removal movers moving mover",
  "blog article articles post posts guide guides insights",
  "portfolio work examples projects case results proof",
  "calculator calculate estimator estimate earnings",
  "login portal account dashboard signin",
  "ai chatgpt automation assistant",
  "local near nearby area city town",
  "review reviews testimonial testimonials rating",
];

const SYN = new Map<string, string[]>();
for (const line of SYNONYM_GROUPS) {
  const words = line.split(" ");
  for (const w of words) SYN.set(w, [...(SYN.get(w) ?? []), ...words.filter((x) => x !== w)]);
}

/** Lower case, no accents, UK and US spellings folded together. */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/(\w)is(ation|ing|ed|e|es)\b/g, "$1iz$2")
    .replace(/colour/g, "color")
    .replace(/[^a-z0-9%£$]+/g, " ")
    .trim();
}

const words = (s: string) => norm(s).split(" ").filter(Boolean);

/** Damerau–Levenshtein distance, stopping early once it passes `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

type Field = { words: string[]; weight: number };
type Prepared = { doc: SearchDoc; fields: Field[]; titleNorm: string };

const WEIGHT = { title: 10, alias: 12, keys: 4, desc: 2.5, parent: 2 };
const TYPE_BOOST: Record<SearchType, number> = { service: 1.25, page: 1.2, industry: 1.15, article: 1.05, guide: 1, case: 1, question: 0.95, section: 0.85 };

export function prepare(docs: SearchDoc[]): Prepared[] {
  return docs.map((doc) => ({
    doc,
    titleNorm: norm(doc.title),
    fields: [
      { words: words(doc.title), weight: WEIGHT.title },
      { words: words(doc.alias ?? ""), weight: WEIGHT.alias },
      { words: words(doc.keys ?? ""), weight: WEIGHT.keys },
      { words: words(doc.desc), weight: WEIGHT.desc },
      { words: words(doc.parent ?? ""), weight: WEIGHT.parent },
    ],
  }));
}

/** How well one query word matches one indexed word, 0 to 1. `loose` allows prefixes, typos and
 *  partial words; synonyms are matched strictly (whole word or plural) so "ad" cannot find "address". */
function wordMatch(q: string, w: string, loose: boolean, typing: boolean): number {
  if (w === q) return 1;
  if (!loose) return w === `${q}s` || q === `${w}s` ? 0.9 : 0;
  if ((q.length >= 3 || typing) && q.length >= 2 && w.startsWith(q)) return 0.85;
  if (q.length >= 5) {
    const max = q.length >= 8 ? 2 : 1;
    // Compare against the word, and against its start for words still being typed.
    if (distance(q, w, max) <= max || (typing && w.length > q.length && distance(q, w.slice(0, q.length), max) <= max)) return 0.6;
  }
  if (q.length >= 4 && w.includes(q)) return 0.4;
  return 0;
}

export type Hit = { doc: SearchDoc; score: number; terms: string[] };
export type SearchResult = { hits: Hit[]; closest: boolean; terms: string[] };

export function search(index: Prepared[], query: string, limit = 60): SearchResult {
  const raw = words(query);
  const qs = raw.filter((w) => !STOP.has(w));
  const terms = qs.length ? qs : raw;
  if (!terms.length) return { hits: [], closest: false, terms: [] };
  const phrase = norm(query);

  const scored = index.map((p) => {
    let total = 0;
    let matched = 0;
    const found: string[] = [];
    terms.forEach((q, qi) => {
      const typing = qi === terms.length - 1 && !/\s$/.test(query);
      const options: [string, number, boolean][] = [[q, 1, true], ...(SYN.get(q) ?? []).map((s): [string, number, boolean] => [s, 0.7, false])];
      let best = 0;
      let bestWord = "";
      for (const f of p.fields) {
        for (const w of f.words) {
          for (const [o, factor, loose] of options) {
            const m = wordMatch(o, w, loose, typing) * factor * f.weight;
            if (m > best) { best = m; bestWord = w; }
          }
        }
      }
      if (best > 0) { matched++; total += best; found.push(bestWord); }
    });
    if (phrase.length > 2 && p.titleNorm.includes(phrase)) total += 8;
    if (phrase.length > 1 && p.titleNorm.startsWith(phrase)) total += 5;
    return { doc: p.doc, score: total * TYPE_BOOST[p.doc.type], matched, terms: found };
  });

  const all = scored.filter((s) => s.matched === terms.length && s.score > 0);
  const closest = all.length === 0;
  const pool = closest ? scored.filter((s) => s.matched > 0 && s.score >= 4) : all;
  const sorted = pool.sort((a, b) => b.matched - a.matched || b.score - a.score);
  // Drop the long tail: results far weaker than the best one only add noise.
  const floor = (sorted[0]?.score ?? 0) * 0.3;
  const hits = sorted
    .filter((h) => h.score >= floor)
    .slice(0, limit)
    .map(({ doc, score, terms: t }) => ({ doc, score, terms: t }));
  return { hits, closest: closest && hits.length > 0, terms: [...terms, ...hits.flatMap((h) => h.terms)] };
}

/** Results grouped by type. The group holding the best result comes first, so "how much does it
 *  cost" leads with Pricing; ties keep the usual type order. */
export function groupHits(hits: Hit[]): { type: SearchType; hits: Hit[] }[] {
  return TYPE_ORDER.map((type) => ({ type, hits: hits.filter((h) => h.doc.type === type) }))
    .filter((g) => g.hits.length)
    .sort((a, b) => Math.max(...b.hits.map((h) => h.score)) - Math.max(...a.hits.map((h) => h.score)));
}

/** Splits text into plain and matched parts for highlighting. */
export function highlight(text: string, terms: string[]): { text: string; hit: boolean }[] {
  const ts = Array.from(new Set(terms.filter((t) => t.length >= 2))).sort((a, b) => b.length - a.length);
  if (!ts.length) return [{ text, hit: false }];
  const out: { text: string; hit: boolean }[] = [];
  const re = /[A-Za-z0-9%£$\u00C0-\u024F]+|[^A-Za-z0-9%£$\u00C0-\u024F]+/g;
  for (const m of text.match(re) ?? []) {
    const n = norm(m);
    const t = n && ts.find((x) => n.startsWith(x) || (x.length >= 4 && n.length >= 4 && (x.startsWith(n) || n === x)));
    if (t && n) {
      const len = Math.min(m.length, Math.max(t.length, 1));
      out.push({ text: m.slice(0, len), hit: true });
      if (len < m.length) out.push({ text: m.slice(len), hit: false });
    } else out.push({ text: m, hit: false });
  }
  return out;
}

/* Index loading, shared by the panel and the results page. */
let cache: Promise<Prepared[]> | null = null;
export function loadIndex(): Promise<Prepared[]> {
  if (!cache) {
    cache = fetch("/api/search-index")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((docs: SearchDoc[]) => prepare(docs))
      .catch((e) => { cache = null; throw e; });
  }
  return cache;
}

/* Recent searches, kept on this device only. */
const RECENT_KEY = "jadeed-recent-searches";
export function getRecent(): string[] {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]").slice(0, 5); } catch { return []; }
}
export function saveRecent(q: string) {
  const t = q.trim();
  if (t.length < 2) return;
  try { localStorage.setItem(RECENT_KEY, JSON.stringify([t, ...getRecent().filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 5))); } catch {}
}
export function removeRecent(q: string) {
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(getRecent().filter((x) => x !== q))); } catch {}
}
