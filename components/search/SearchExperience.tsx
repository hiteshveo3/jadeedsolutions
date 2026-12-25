"use client";
/* Site search, used two ways: as the panel opened from the header, the menu, Ctrl/Cmd+K or "/"
   (mode "panel"), and as the full /search page (mode "page"). Same engine, same results.
   Rows are full width with square edges and a sage hover (owner, 19 Dec 2026). */
import { useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  ArrowRight,
  Award,
  Book1,
  Buildings,
  Clock,
  CloseCircle,
  DocumentText,
  DocumentText1,
  Shop,
  MagicStar,
  Map1,
  MessageQuestion,
  SearchNormal1,
  type Icon,
} from "@/components/glyphs";
import { getRecent, groupHits, highlight, loadIndex, removeRecent, saveRecent, search, type Hit } from "@/lib/search/engine";
import { TYPE_LABEL, type SearchType } from "@/lib/search/types";
import s from "./search.module.css";

type Prepared = Awaited<ReturnType<typeof loadIndex>>;

const TYPE_ICON: Record<SearchType, Icon> = {
  service: Shop,
  page: DocumentText,
  industry: Buildings,
  question: MessageQuestion,
  article: Book1,
  section: DocumentText1,
  guide: Map1,
  case: Award,
};

const SUGGESTIONS = ["Pricing", "Local SEO", "Website cost", "Google Ads", "Plumbers", "How it works"];
const POPULAR: { title: string; url: string; desc: string; icon: Icon }[] = [
  { title: "Pricing: the Growth Partnership", url: "/pricing", desc: "No upfront fee, a share of eligible revenue", icon: DocumentText },
  { title: "How it works", url: "/how-it-works", desc: "From application to quarterly reviews", icon: Map1 },
  { title: "All services", url: "/services", desc: "Websites, SEO, apps and Google Ads", icon: Shop },
  { title: "Apply for the Growth Partnership", url: "/apply", desc: "Guided application, no fee to apply", icon: DocumentText1 },
];

type Row = { key: string; url?: string; onPick?: () => void };

export function SearchExperience({ mode, initialQuery = "", onClose }: { mode: "panel" | "page"; initialQuery?: string; onClose?: () => void }) {
  const [q, setQ] = useState(initialQuery);
  const query = useDeferredValue(q);
  const [index, setIndex] = useState<Prepared | null>(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<SearchType | "all">("all");
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    loadIndex().then((i) => live && setIndex(i)).catch(() => live && setFailed(true));
    setRecent(getRecent());
    input.current?.focus();
    return () => { live = false; };
  }, []);

  const result = useMemo(() => (index && query.trim() ? search(index, query) : null), [index, query]);
  const groups = useMemo(() => (result ? groupHits(result.hits) : []), [result]);
  const counts = useMemo(() => Object.fromEntries(groups.map((g) => [g.type, g.hits.length])) as Record<SearchType, number>, [groups]);
  useEffect(() => { setFilter("all"); }, [query]);
  useEffect(() => { setActive(0); }, [query, filter]);

  /* In the panel, each group shows its best few; a filter or the results page shows all. */
  const cap = mode === "panel" && filter === "all" ? 4 : Infinity;
  const shown = groups.filter((g) => filter === "all" || g.type === filter).map((g) => ({ ...g, hits: g.hits.slice(0, cap) }));
  const total = result?.hits.length ?? 0;

  /* Auto-complete: the best title that starts with what was typed, shown in grey after the
     cursor. Tab or → at the end of the text accepts it. */
  const completion = useMemo(() => {
    const typed = q.replace(/^\s+/, "");
    if (!index || typed.length < 2 || /\s$/.test(q)) return "";
    const lower = typed.toLowerCase();
    let best = "";
    for (const p of index) {
      const t = p.doc.title;
      if (t.length > typed.length && t.toLowerCase().startsWith(lower) && (!best || t.length < best.length) && p.doc.type !== "question") best = t;
    }
    return best ? q + best.slice(typed.length) : "";
  }, [index, q]);
  const acceptCompletion = () => { if (completion) setQ(completion); };

  /* Empty box: example searches type themselves out, so people see what they can ask. */
  const example = useTypewriter(!q, ["website cost", "local SEO for plumbers", "how it works", "Google Ads", "revenue share"]);

  const open = (url: string) => {
    saveRecent(q);
    onClose?.();
    window.location.href = url;
  };
  const askAi = () => {
    saveRecent(q);
    onClose?.();
    window.dispatchEvent(new CustomEvent("open-jadeed-chat", { detail: { question: q.trim() } }));
  };

  /* Every selectable row, in screen order, for the arrow keys. */
  const rows: Row[] = [];
  if (result) {
    shown.forEach((g) => g.hits.forEach((h) => rows.push({ key: h.doc.id, url: h.doc.url })));
    if (q.trim()) rows.push({ key: "ai", onPick: askAi });
  } else if (!q.trim()) {
    recent.forEach((r) => rows.push({ key: `recent:${r}`, onPick: () => setQ(r) }));
    POPULAR.forEach((p) => rows.push({ key: `pop:${p.url}`, url: p.url }));
  }
  const pick = (r: Row | undefined) => { if (!r) return; if (r.url) open(r.url); else r.onPick?.(); };
  const isActive = (key: string) => rows[active]?.key === key;
  const optionId = (key: string) => `sr-${key.replace(/[^a-zA-Z0-9]+/g, "-")}`;

  useEffect(() => {
    const el = list.current?.querySelector<HTMLElement>("[data-active]");
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    const atEnd = e.currentTarget.selectionStart === q.length;
    if ((e.key === "Tab" || e.key === "ArrowRight") && completion && atEnd && !e.shiftKey) { e.preventDefault(); acceptCompletion(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, rows.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter") {
      e.preventDefault();
      if (rows.length) pick(rows[active]);
      else if (q.trim() && mode === "panel") open(`/search?q=${encodeURIComponent(q.trim())}`);
    } else if (e.key === "Escape" && mode === "panel") { e.preventDefault(); if (q) setQ(""); else onClose?.(); }
  };

  /* The results page keeps the query in the address, so results can be shared and reloaded. */
  useEffect(() => {
    if (mode !== "page") return;
    const url = query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search";
    window.history.replaceState(null, "", url);
  }, [mode, query]);

  const mark = (text: string) => (
    <>{highlight(text, result?.terms ?? []).map((p, i) => (p.hit ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>))}</>
  );

  const resultRow = (h: Hit) => {
    const I = TYPE_ICON[h.doc.type];
    const on = isActive(h.doc.id);
    const sub = h.doc.type === "section" || h.doc.type === "question" ? `In ${h.doc.parent}` : h.doc.meta;
    return (
      <a
        key={h.doc.id}
        id={optionId(h.doc.id)}
        role="option"
        aria-selected={on}
        data-active={on || undefined}
        href={h.doc.url}
        className={s.row}
        onMouseMove={() => setActive(rows.findIndex((r) => r.key === h.doc.id))}
        onClick={(e) => { e.preventDefault(); open(h.doc.url); }}
      >
        <span className={s.tile}><I size={20} /></span>
        <span className={s.text}>
          <span className={s.title}>{mark(h.doc.title)}</span>
          {h.doc.desc && <span className={s.desc}>{mark(h.doc.desc)}</span>}
          {sub && <span className={s.meta}>{sub}</span>}
        </span>
        <ArrowRight size={18} className={s.go} />
      </a>
    );
  };

  return (
    <div className={`${s.wrap} ${mode === "page" ? s.page : s.panel}`}>
      <div className={s.head}>
        <label className={s.field}>
          <SearchNormal1 size={20} />
          <span className={s.sr}>Search Jadeed Solutions</span>
          <span className={s.inputWrap}>
            <span aria-hidden="true" className={s.ghost}>
              {q ? <><span className={s.ghostTyped}>{q}</span>{completion.slice(q.length)}</> : <><span className={s.lead}>Search </span><span className={s.ghostExample}>{example}</span><span className={s.caret} /></>}
            </span>
            <input
              ref={input}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onKey}
              aria-label="Search services, industries, articles or questions"
              className="bg-transparent"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              role="combobox"
              aria-autocomplete="both"
              aria-expanded={rows.length > 0}
              aria-controls="search-results"
              aria-activedescendant={rows[active] ? optionId(rows[active].key) : undefined}
            />
          </span>
          {completion && (
            <button type="button" className={s.accept} onClick={() => { acceptCompletion(); input.current?.focus(); }} aria-label={`Complete to ${completion}`}>
              <kbd>Tab</kbd>
              <ArrowRight size={20} className={s.acceptTouch} />
            </button>
          )}
          {q && (
            <button type="button" className={s.clear} aria-label="Clear search" onClick={() => { setQ(""); input.current?.focus(); }}>
              <CloseCircle size={18} />
            </button>
          )}
        </label>
        {mode === "panel" && (
          <button type="button" className={s.cancel} onClick={onClose}>
            <span className={s.cancelText}>Cancel</span>
            <kbd className={s.kbd}>Esc</kbd>
          </button>
        )}
      </div>


      <div ref={list} id="search-results" role="listbox" aria-label="Search results" className={s.body}>
        {failed && <p className={s.note}>Search could not load. Try again, or browse the <a href="/site-map">site map</a>.</p>}

        {!failed && q.trim() && !index && (
          <div className={s.loading} aria-live="polite">{[0, 1, 2].map((i) => <span key={i} />)}<span className={s.sr}>Loading results</span></div>
        )}

        {/* Before typing: recent searches, suggestions and popular pages. */}
        {!q.trim() && (
          <>
            {recent.length > 0 && (
              <section className={s.group}>
                <h3 className={s.groupHead}>Recent</h3>
                {recent.map((r) => {
                  const key = `recent:${r}`;
                  return (
                    <div key={key} className={s.recentRow} data-active={isActive(key) || undefined} onMouseMove={() => setActive(rows.findIndex((x) => x.key === key))}>
                      <button type="button" id={optionId(key)} role="option" aria-selected={isActive(key)} className={s.recentBtn} onClick={() => setQ(r)}>
                        <Clock size={18} /> {r}
                      </button>
                      <button type="button" className={s.remove} aria-label={`Remove ${r} from recent searches`} onClick={() => { removeRecent(r); setRecent(getRecent()); }}>
                        <CloseCircle size={16} />
                      </button>
                    </div>
                  );
                })}
              </section>
            )}
            <div className={s.suggest}>
              {SUGGESTIONS.map((t) => (
                <button key={t} type="button" onClick={() => { setQ(t); input.current?.focus(); }}>
                  <SearchNormal1 size={16} /> {t}
                </button>
              ))}
            </div>
            <section className={s.group}>
              <h3 className={s.groupHead}>Popular</h3>
              {POPULAR.map((p) => {
                const key = `pop:${p.url}`;
                const on = isActive(key);
                return (
                  <a key={key} id={optionId(key)} role="option" aria-selected={on} data-active={on || undefined} href={p.url} className={s.row}
                    onMouseMove={() => setActive(rows.findIndex((x) => x.key === key))}
                    onClick={(e) => { e.preventDefault(); open(p.url); }}>
                    <span className={s.tile}><p.icon size={20} /></span>
                    <span className={s.text}><span className={s.title}>{p.title}</span><span className={s.desc}>{p.desc}</span></span>
                    <ArrowRight size={18} className={s.go} />
                  </a>
                );
              })}
            </section>
          </>
        )}

        {result && total > 0 && (
          <>
            {filter !== "all" && <button type="button" className={s.more} onClick={() => setFilter("all")}>← All {total} results</button>}
            {result.closest && <p className={s.note}>No exact match for “{q.trim()}”, so here are the closest.</p>}
            {shown.map((g) => (
              <section key={g.type} className={s.group} aria-label={TYPE_LABEL[g.type]}>
                <h3 className={s.groupHead}>{TYPE_LABEL[g.type]} <span>{counts[g.type]}</span></h3>
                {g.hits.map((h) => resultRow(h))}
                {mode === "panel" && filter === "all" && counts[g.type] > cap && (
                  <button type="button" className={s.more} onClick={() => setFilter(g.type)}>Show all {counts[g.type]} {TYPE_LABEL[g.type].toLowerCase()}</button>
                )}
              </section>
            ))}
          </>
        )}

        {result && total === 0 && (
          <div className={s.empty}>
            <p className={s.emptyTitle}>No results for “{q.trim()}”</p>
            <p>Try a shorter word, a service like “SEO” or “website”, or ask Jadeed AI. It answers from this website.</p>
          </div>
        )}

        {result && q.trim() && (
          <section className={s.group}>
            <button type="button" id={optionId("ai")} role="option" aria-selected={isActive("ai")} data-active={isActive("ai") || undefined}
              className={`${s.row} ${s.ai}`} onMouseMove={() => setActive(rows.findIndex((r) => r.key === "ai"))} onClick={askAi}>
              <span className={`${s.tile} ${s.aiTile}`}><MagicStar size={20} /></span>
              <span className={s.text}>
                <span className={s.title}>Ask Jadeed AI: “{q.trim()}”</span>
                <span className={s.desc}>Get an answer in a sentence or two, from this website</span>
              </span>
              <ArrowRight size={18} className={s.go} />
            </button>
          </section>
        )}
      </div>

      {mode === "panel" && (
        <div className={s.foot}>
          <span className={s.keys}><kbd>↑</kbd><kbd>↓</kbd> to move <kbd>Enter</kbd> to open <kbd>Esc</kbd> to close</span>
          {q.trim() && total > 0 && <a href={`/search?q=${encodeURIComponent(q.trim())}`} onClick={() => saveRecent(q)}>See all {total} results</a>}
        </div>
      )}
    </div>
  );
}

/** Types each example out, waits, deletes it and moves on. Still text with reduced motion. */
function useTypewriter(on: boolean, items: string[]) {
  const [text, setText] = useState(items[0]);
  useEffect(() => {
    if (!on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = 0, back = false;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = items[i];
      if (!back) {
        n++;
        setText(word.slice(0, n));
        if (n >= word.length) { back = true; timer = setTimeout(step, 1600); return; }
        timer = setTimeout(step, 70);
      } else {
        n--;
        setText(word.slice(0, n));
        if (n <= 0) { back = false; i = (i + 1) % items.length; timer = setTimeout(step, 300); return; }
        timer = setTimeout(step, 35);
      }
    };
    setText("");
    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);
  return text;
}
