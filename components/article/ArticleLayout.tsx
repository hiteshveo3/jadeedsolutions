/**
 * The shared Jadeed article layout (Dec 2026). Server-rendered; only the contents rail/bar, share
 * buttons and any calculators run in the browser.
 *
 *  ┌ masthead: breadcrumb · title · byline ─────────┬ short answer ┐
 *  ├ cover image (whole width) ─────────────────────────────────────┤
 *  ├ contents rail │ reading column (640px), figures up to 880px    │
 *  └───────────────┴ author · sources · share · one call to action ─┘
 *
 * Long research pieces pass `parts` (numbered chapters, each with sections). Short pieces pass one
 * unnumbered part, or `body` + `outline` when the content renders its own headings.
 */
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Author } from "@/lib/authors";
import { ShareRow } from "@/components/blog/ShareRow";
import { ContentsBar, ContentsRail, ReadingProvider, type NavPart } from "./ArticleNav";
import { readingMinutes } from "./content";
import { ArrowRight } from "@/components/glyphs";
import s from "./article.module.css";

export type ArticleSection = { id: string; title: string; nav?: string; content: ReactNode; words: number };
export type ArticlePart = {
  id: string;
  number?: number;
  title: string;
  summary?: string;
  lead?: ReactNode;
  leadWords?: number;
  sections: ArticleSection[];
};
export type Source = { title: string; publisher: string; url: string };

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function ArticleLayout({
  title,
  category,
  author,
  published,
  updated,
  shortAnswer,
  image,
  stats,
  parts,
  body,
  outline,
  words,
  shareUrl,
  sources,
  sourcesChecked,
}: {
  title: string;
  category: string;
  author: Author;
  published: string;
  updated?: string;
  shortAnswer: string;
  image?: { src: string; alt: string; width: number; height: number; position?: string; caption?: ReactNode; preserveAspectRatio?: boolean };
  stats?: { value: string; label: string }[];
  parts?: ArticlePart[];
  /** For content that renders its own headings (block posts): the body and a flat outline. */
  body?: ReactNode;
  outline?: { id: string; title: string }[];
  /** Total words, when `parts` is not used. */
  words?: number;
  shareUrl: string;
  sources?: Source[];
  sourcesChecked?: string;
}) {
  const partWords = (p: ArticlePart) => (p.leadWords ?? 0) + p.sections.reduce((a, x) => a + x.words, 0);
  const totalWords = parts ? parts.reduce((a, p) => a + partWords(p), 0) : (words ?? 0);
  const minutes = readingMinutes(totalWords);

  const nav: NavPart[] = parts
    ? parts.map((p) => ({ id: p.id, number: p.number, title: p.title, minutes: readingMinutes(partWords(p)), sections: p.sections.map((x) => ({ id: x.id, title: x.nav ?? x.title })) }))
    : [{ id: "article-content", title: "Contents", minutes, sections: outline ?? [] }];
  const ids = nav.flatMap((p) => [p.id, ...p.sections.map((x) => x.id)]);
  const showNav = ids.length > 3;
  const numberedCount = nav.filter((p) => p.number).length;
  const showUpdated = updated && updated !== published;

  return (
    <article className={s.article}>
      <header className={s.masthead}>
        <div className={s.mastGrid}>
          <div className={s.mastMain}>
            <h1 className={s.title}>{title}</h1>
            <div className={s.byline}>
              <Image src={author.avatar} alt="" width={48} height={48} className={s.avatar} />
              <div className={s.bylineText}>
                <p className={s.bylineName}>
                  By <Link href={`/author/${author.slug}`}>{author.name}</Link>
                  <span className={s.bylineRole}>{author.role.split(",")[0]}</span>
                </p>
                <p className={s.bylineMeta}>
                  <span>Published <time dateTime={published}>{fmt(published)}</time></span>
                  {showUpdated && <span>Updated <time dateTime={updated}>{fmt(updated!)}</time></span>}
                  <span>{minutes} min read</span>
                </p>
              </div>
            </div>
          </div>
          <aside className={s.answer} aria-labelledby="short-answer">
            <h2 id="short-answer" className={s.answerLabel}>Short answer</h2>
            <p className={s.answerText}>{shortAnswer}</p>
          </aside>
        </div>
        {image && (
          <figure className={s.cover}>
            <div className={s.coverFrame} style={{ ["--ratio" as string]: `${image.width} / ${image.height}`, ["--pos" as string]: image.position ?? "50% 50%", aspectRatio: image.preserveAspectRatio ? `${image.width} / ${image.height}` : undefined }}>
              <Image src={image.src} alt={image.alt} fill priority unoptimized={image.src.startsWith("/blog/") && image.src.endsWith(".png")} sizes="(min-width: 1320px) 1240px, calc(100vw - 40px)" className={s.coverImg} />
            </div>
            {image.caption && <figcaption className={s.coverCaption}>{image.caption}</figcaption>}
          </figure>
        )}
        {stats && stats.length > 0 && (
          <dl className={s.stats}>
            {stats.map((st) => (
              <div key={st.label}>
                <dt>{st.label}</dt>
                <dd>{st.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <ReadingProvider ids={ids} bodyId="article-content">
        <div className={s.layout} data-nav={showNav ? "true" : undefined}>
          {showNav && (
            <aside className={s.railCol}>
              <ContentsRail
                parts={nav}
                minutes={minutes}
                footer={
                  <>
                    <ShareRow url={shareUrl} title={title} compact />
                    <Link href="/tools/growth-check" className={s.railLink}>Free 2-minute Growth Check <ArrowRight size={16} variant="Linear" color="currentColor" aria-hidden="true" /></Link>
                  </>
                }
              />
            </aside>
          )}
          <div className={s.main}>
            {showNav && <ContentsBar parts={nav} minutes={minutes} />}
            <div id="article-content" className={s.content}>
              {parts
                ? parts.map((part) => (
                    <section key={part.id} id={part.id} className={s.part} aria-labelledby={part.number ? `${part.id}-title` : undefined}>
                      {part.number && (
                        <header className={s.partHead}>
                          <p className={s.partKicker}>
                            Part {String(part.number).padStart(2, "0")}
                            <span> of {String(numberedCount).padStart(2, "0")}</span>
                          </p>
                          <h2 id={`${part.id}-title`} className={s.partTitle}>{part.title}</h2>
                          {part.summary && <p className={s.partSummary}>{part.summary}</p>}
                          <p className={s.partMeta}>
                            {part.sections.length} {part.sections.length === 1 ? "section" : "sections"} · about {readingMinutes(partWords(part))} min
                          </p>
                        </header>
                      )}
                      {part.lead && <div className={s.prose}>{part.lead}</div>}
                      {part.sections.map((sec) => (
                        <div key={sec.id} className={s.section}>
                          <h3 id={sec.id} className={s.sectionTitle}>{sec.title}</h3>
                          <div className={s.prose}>{sec.content}</div>
                        </div>
                      ))}
                    </section>
                  ))
                : body}
            </div>

            <footer className={s.end}>
              <div className={s.authorCard}>
                <Image src={author.avatar} alt="" width={72} height={72} className={s.authorPhoto} />
                <div>
                  <p className={s.authorKicker}>Written by</p>
                  <p className={s.authorName}><Link href={`/author/${author.slug}`}>{author.name}</Link></p>
                  <p className={s.authorRole}>{author.role}</p>
                  <p className={s.authorBio}>{author.bio}</p>
                </div>
              </div>

              {sources && sources.length > 0 && (
                <section className={s.sources} aria-labelledby="sources-title">
                  <h2 id="sources-title" className={s.endTitle}>Sources</h2>
                  {sourcesChecked && <p className={s.sourcesNote}>{sourcesChecked}</p>}
                  <ol>
                    {sources.map((src) => (
                      <li key={src.url}>
                        <a href={src.url} rel="noopener noreferrer">{src.title}</a>
                        <span> · {src.publisher}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              <div className={s.shareEnd}>
                <p className={s.endTitleSmall}>Share this guide</p>
                <ShareRow url={shareUrl} title={title} />
              </div>

              <section className={s.cta} aria-labelledby="article-cta">
                <h2 id="article-cta" className={s.ctaTitle}>Want this worked out for your business?</h2>
                <p className={s.ctaText}>
                  Send us your details and we will review your website, Google visibility and competitors, then reply within one
                  business day with a free plan.
                </p>
                <div className={s.ctaActions}>
                  <Link href="/contact" className={s.ctaButton}>Get a free plan</Link>
                  <Link href="/tools/growth-check" className={s.ctaLink}>Or take the 2-minute Growth Check <ArrowRight size={16} variant="Linear" color="currentColor" aria-hidden="true" /></Link>
                </div>
              </section>
            </footer>
          </div>
        </div>
      </ReadingProvider>
    </article>
  );
}

/** A quiet, relevant next step placed inside the text (use once per article at most). */
export function ArticleNote({ href, children, action }: { href: string; children: ReactNode; action: string }) {
  return (
    <p className={s.note}>
      <span>{children}</span>{" "}
      <Link href={href} className={s.noteLink}>{action} <ArrowRight size={16} variant="Linear" color="currentColor" aria-hidden="true" /></Link>
    </p>
  );
}
