import { furniturePage } from "@/lib/furniture-page";
import { allAuthors } from "@/lib/authors";
import { archiveYearParams, livePosts } from "@/lib/blog";
import { publishedCaseStudies } from "@/lib/case-studies";
import { comparisons } from "@/lib/comparisons";
import { guides } from "@/lib/guides";
import { handbookMeta } from "@/lib/profit-share-handbook";
import { industries } from "@/lib/industries";
import { services } from "@/lib/services";
import { LESSONS_ADDED, lessons } from "@/lib/videos";

/** Date the core marketing pages were last substantively revised. Update when they change. */
export const SITE_CONTENT_UPDATED = "2026-12-09";

/** Pages revised after SITE_CONTENT_UPDATED, each with its own date (brief F25). Add a line when a page changes. */
const PAGE_UPDATED: Record<string, string> = {
  "": "2026-12-22", "/about": "2026-12-21", "/how-it-works": "2026-12-21", "/reporting": "2026-12-21",
  "/pricing": "2026-12-21", "/services": "2026-12-21", "/tools": "2026-12-21", "/compare": "2026-12-21",
  "/portfolio": "2026-12-21", "/privacy": "2026-12-21", "/case-studies/alpha-movers": "2026-12-21",
  "/profit-share-handbook": "2026-12-21", "/author/sameer-ahmad-basra": "2026-12-21",
  "/our-approach": "2026-12-22", "/services/app-development": "2026-12-21",
};

export type SitemapEntry = { path: string; title: string; updated: string; group: string };

/**
 * Every indexable page, grouped for the HTML sitemap and used by sitemap.xml.
 * Excluded on purpose: city pages (noindex until they have real local proof),
 * monthly blog archives (thin listings), client proposals and API routes.
 */
function rawEntries(): SitemapEntry[] {
  const u = SITE_CONTENT_UPDATED;
  return [
    { path: "", title: "Home", updated: u, group: "Company" },
    { path: "/about", title: "About Jadeed Solutions", updated: u, group: "Company" },
    { path: "/sameer-ahmad-basra", title: "Founder: Sameer Ahmad Basra", updated: u, group: "Company" },
    ...allAuthors().map((a) => ({ path: `/author/${a.slug}`, title: `Author: ${a.name}`, updated: u, group: "Company" })),
    { path: "/how-it-works", title: "How it works", updated: u, group: "Company" },
    { path: "/our-approach", title: "Our Approach", updated: u, group: "Company" },
    { path: "/why-partnership", title: "Why a partnership, not a fee", updated: u, group: "Company" },
    { path: "/reporting", title: "How reporting works", updated: u, group: "Company" },
    { path: "/contact", title: "Contact", updated: u, group: "Company" },
    { path: "/contact/details", title: "Contact details and office hours", updated: u, group: "Company" },
    { path: "/apply", title: "Apply for a Growth Partnership", updated: u, group: "Partnerships" },

    { path: "/interior-design-marketing-dubai", title: "Interior design marketing in Dubai", updated: "2026-11-09", group: "Partnerships" },
    { path: "/interior-design-marketing-london", title: "Interior design marketing in London", updated: "2026-11-09", group: "Partnerships" },
    ...(furniturePage.published ? [{ path: furniturePage.path, title: furniturePage.title, updated: furniturePage.updated, group: "Partnerships" }] : []),

    { path: "/services", title: "All services", updated: u, group: "Services" },
    ...services.map((s) => ({ path: `/services/${s.slug}`, title: s.title, updated: u, group: "Services" })),
    { path: "/pricing", title: "Pricing: the Growth Partnership", updated: u, group: "Services" },
    { path: handbookMeta.path, title: handbookMeta.label, updated: handbookMeta.updated, group: "Services" },

    { path: "/industries", title: "All industries", updated: u, group: "Industries" },
    ...industries.map((i) => ({ path: `/industries/${i.slug}`, title: i.navLabel, updated: i.updated && i.updated > u ? i.updated : u, group: "Industries" })),

    { path: "/portfolio", title: "Portfolio", updated: u, group: "Proof" },
    ...publishedCaseStudies().map((c) => ({ path: `/case-studies/${c.id}`, title: `Case study: ${c.client}`, updated: u, group: "Proof" })),
    { path: "/compare", title: "Comparisons", updated: u, group: "Proof" },
    ...comparisons.map((c) => ({ path: `/compare/${c.slug}`, title: c.h1, updated: c.updated, group: "Proof" })),

    { path: "/guides", title: "All guides", updated: u, group: "Guides & tools" },
    ...guides.map((g) => ({ path: `/guides/${g.slug}`, title: g.title, updated: g.updated, group: "Guides & tools" })),
    { path: "/videos", title: "Videos", updated: LESSONS_ADDED, group: "Guides & tools" },
    ...lessons.map((l) => ({ path: `/videos/${l.slug}`, title: l.title, updated: LESSONS_ADDED, group: "Guides & tools" })),
    { path: "/tools", title: "Free tools", updated: u, group: "Guides & tools" },
    { path: "/tools/growth-check", title: "Growth Check", updated: u, group: "Guides & tools" },

    { path: "/blog", title: "Blog", updated: u, group: "Blog" },
    ...livePosts().map((p) => ({ path: `/blog/${p.slug}`, title: p.title, updated: p.updated ?? p.date, group: "Blog" })),
    { path: "/blog/archive", title: "Blog archive", updated: u, group: "Blog" },
    ...archiveYearParams().map(({ year }) => ({ path: `/blog/archive/${year}`, title: `Articles from ${year}`, updated: u, group: "Blog" })),

    { path: "/privacy", title: "Privacy policy", updated: u, group: "Legal" },
    { path: "/terms", title: "Terms of service", updated: u, group: "Legal" },
  ];
}

/** Display and priority order of the groups. Anything not listed here is appended last. */
export const SITEMAP_GROUP_ORDER = ["Company", "Services", "Partnerships", "Industries", "Proof", "Guides & tools", "Blog", "Legal"];

/** One entry per path (first wins), every path starts with "/" (or is the home page ""),
 *  no trailing slash, groups in a fixed order. Used by sitemap.xml and the HTML site map. */
export function sitemapEntries(): SitemapEntry[] {
  const seen = new Set<string>();
  const clean = rawEntries()
    .map((e) => ({ ...e, path: e.path === "/" ? "" : e.path.replace(/\/+$/, "") }))
    .map((e) => ({ ...e, updated: PAGE_UPDATED[e.path] ?? e.updated }))
    .filter((e) => (e.path === "" || e.path.startsWith("/")) && !seen.has(e.path) && !!seen.add(e.path));
  const rank = (g: string) => { const i = SITEMAP_GROUP_ORDER.indexOf(g); return i === -1 ? SITEMAP_GROUP_ORDER.length : i; };
  return clean.map((e, i) => ({ e, i })).sort((a, b) => rank(a.e.group) - rank(b.e.group) || a.i - b.i).map(({ e }) => e);
}

export function sitemapGroups(entries: SitemapEntry[] = sitemapEntries()): { group: string; items: SitemapEntry[] }[] {
  const names = Array.from(new Set(entries.map((e) => e.group)));
  return names.map((group) => ({ group, items: entries.filter((e) => e.group === group) }));
}
