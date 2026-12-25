/* Site search index (server only). Built from the same sources as the sitemap, so every
   indexable page is searchable, plus the things people actually look for inside pages:
   article sections and the questions answered in FAQs. Served as JSON by /api/search-index. */
import { getToc, livePosts } from "@/lib/blog";
import { publishedCaseStudies } from "@/lib/case-studies";
import { comparisons } from "@/lib/comparisons";
import { guides } from "@/lib/guides";
import { industries } from "@/lib/industries";
import { pricingFaqs } from "@/lib/pricing-faqs";
import { handbookFaqs, handbookMeta } from "@/lib/profit-share-handbook";
import { services } from "@/lib/services";
import { authors } from "@/lib/authors";
import { sitemapEntries } from "@/lib/sitemap-data";
import type { SearchDoc } from "./types";

/** Articles that have their own page folder and their own section ids. */
const CUSTOM_ARTICLES = new Set(["local-seo-google-ads-service-business", "download-public-instagram-photos-without-login"]);

const clip = (s: string, n = 180) => {
  const t = s.replace(/\s+/g, " ").replace(/[*_`#>]/g, "").trim();
  return t.length > n ? `${t.slice(0, n - 1).replace(/\s+\S*$/, "")}…` : t;
};

/** Link that opens the page and scrolls to the question (text fragment, ignored where unsupported). */
const toText = (path: string, text: string) => `${path}#:~:text=${encodeURIComponent(text.replace(/[?.!]+$/, "").slice(0, 80))}`;

/** Short descriptions for pages that only have a title in the sitemap. */
const PAGE_DESC: Record<string, string> = {
  "": "Website, SEO, apps and Google Ads for local service businesses, run as one Growth Partnership.",
  "/about": "Who we are, how we work and the people behind Jadeed Solutions.",
  "/how-it-works": "Apply, a written assessment, an agreement, the build, then growth with quarterly reviews.",
  "/our-approach": "We set it up, then show you how to run it. Watch the guide we made for the Sports Garments online store.",
  "/why-partnership": "Why we take a share of revenue instead of a monthly fee, and what that means for you.",
  "/reporting": "How enquiries, bookings and revenue are recorded and shared with you every month.",
  "/contact": "Reach our team or tell us about a project.",
  "/contact/details": "Phone, WhatsApp, email and office hours in Narowal.",
  "/apply": "Apply for a Growth Partnership or request a software build.",
  "/pricing": "One partnership model: no upfront fee, a share of eligible revenue on a 12-month term.",
  "/portfolio": "Websites, SEO and apps we have built for service businesses.",
  "/tools/growth-check": "A two-minute check of where your business is losing enquiries.",
  "/tools": "Free tools for service businesses.",
  "/blog": "Practical guides on SEO, ads, websites and apps, from real client work.",
  "/privacy": "How we collect, use and protect your data.",
  "/terms": "The terms that apply when you use this website.",
};

/** Extra words people type for a page that are not in its title. */
const PAGE_KEYS: Record<string, string> = {
  "/pricing": "price cost fee fees rate commission percentage revenue share how much charge 5% 10% upfront",
  "/contact": "call phone email whatsapp message reach talk",
  "/contact/details": "address Pakistan office location map directions",
  "/apply": "apply application join start eligibility qualify software",
  "/how-it-works": "process steps apply onboarding timeline",
  "/our-approach": "sports garments app guide video walkthrough mobile software planning design development handover training online store orders products woocommerce",
  "/why-partnership": "revenue share profit share no retainer performance",
  "/portfolio": "work examples results projects clients",
  "/reporting": "dashboard numbers report monthly analytics",
  "/about": "team company founder story",
};

/** Words people use for each service that are not in its title. */
const SERVICE_KEYS: Record<string, string> = {
  seo: "seo local seo google maps ranking rank search organic",
  "web-development": "website websites site web design build redesign",
  "app-development": "app apps mobile application software portal booking",
  "digital-advertising": "google ads ppc adwords paid ads advertising campaigns",
};

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];
  const add = (d: SearchDoc) => docs.push(d);

  const servicePaths = new Set(services.map((s) => `/services/${s.slug}`));
  const industryPaths = new Set(industries.map((i) => `/industries/${i.slug}`));
  const postPaths = new Set(livePosts().map((p) => `/blog/${p.slug}`));
  const guidePaths = new Set(guides.map((g) => `/guides/${g.slug}`));
  const comparePaths = new Set(comparisons.map((c) => `/compare/${c.slug}`));
  const casePaths = new Set(publishedCaseStudies().map((c) => `/case-studies/${c.id}`));

  /* 1. Plain pages from the sitemap (everything that has no richer source below). */
  for (const e of sitemapEntries()) {
    const p = e.path;
    if (servicePaths.has(p) || industryPaths.has(p) || postPaths.has(p) || guidePaths.has(p) || comparePaths.has(p) || casePaths.has(p)) continue;
    if (p.startsWith("/author/") || p.startsWith("/blog/archive/")) continue;
    add({ id: `page:${p || "/"}`, type: "page", title: e.title, url: p || "/", desc: PAGE_DESC[p] ?? "", alias: PAGE_KEYS[p], keys: e.group });
  }

  /* Tasks people search for by name (brief F21, 21 Dec 2026): each goes to the place that does the job. */
  add({ id: "page:estimator", type: "page", title: "Earnings calculator", url: "/#estimator", desc: "Choose your usual job, extra jobs a month and your costs to see what you keep and our share.", alias: "calculator calculate estimator estimate earnings numbers work out how much keep share" });
  add({ id: "page:our-work", type: "page", title: "Our work and case studies", url: "/portfolio", desc: "Real projects with their Search Console data, and public reviews.", alias: "case study case studies our work portfolio results proof examples clients" });
  add({ id: "page:afs-removals", type: "case", title: "AFS Removals: quote system and search data", url: "/portfolio#afs-removals", desc: "The live AFS quote system and daily Google Search Console data, 4 September to 3 December 2026.", alias: "afs afs removals removals quote system evidence search console" });
  for (const a of Object.values(authors)) add({ id: `page:author:${a.slug}`, type: "page", title: `${a.name}, founder`, url: `/author/${a.slug}`, desc: "Founder of Jadeed Solutions: background, articles and guides.", alias: `${a.name} founder author articles sameer` });

  add({ id: "page:login", type: "page", title: "Client login", url: "/app", desc: "See your results, work and invoices in your client portal.", alias: "login log in sign in signin portal account dashboard client area" });

  /* 2. Services */
  for (const s of services) {
    const url = `/services/${s.slug}`;
    add({ id: `service:${s.slug}`, type: "service", title: s.title, url, desc: clip(s.summary || s.description), alias: SERVICE_KEYS[s.slug], keys: `${s.category} ${s.tagline} ${s.included.join(" ")} ${s.idealFor.join(" ")}` });
    for (const f of s.faqs) add({ id: `q:${url}:${f.question}`, type: "question", title: f.question, url: toText(url, f.question), desc: clip(f.answer), parent: s.title });
  }

  /* 3. Industries */
  for (const i of industries) {
    const url = `/industries/${i.slug}`;
    add({ id: `industry:${i.slug}`, type: "industry", title: i.navLabel, url, desc: clip(i.intro), keys: `${i.audience} ${i.eyebrow} ${i.whoFor.join(" ")} ${i.capabilities.map((c) => c.title).join(" ")}` });
    for (const f of i.faqs) add({ id: `q:${url}:${f.question}`, type: "question", title: f.question, url: toText(url, f.question), desc: clip(f.answer), parent: i.navLabel });
  }

  /* 4. Articles, their sections and their FAQs */
  for (const p of livePosts()) {
    const url = `/blog/${p.slug}`;
    const toc = CUSTOM_ARTICLES.has(p.slug) ? [] : getToc(p);
    add({ id: `article:${p.slug}`, type: "article", title: p.title, url, desc: clip(p.shortAnswer || p.excerpt), keys: `${p.category} ${toc.map((t) => t.label).join(" ")}`, meta: `${p.category} · ${p.readingTime}`, date: p.updated ?? p.date });
    for (const t of toc) {
      const label = t.label.replace(/^\d+\.\s*/, "");
      if (/^(introduction|conclusion|faqs?|frequently asked questions|sources|references)$/i.test(label)) continue;
      add({ id: `section:${p.slug}#${t.id}`, type: "section", title: label, url: `${url}#${t.id}`, desc: "", parent: p.title });
    }
    for (const f of p.faqs ?? []) add({ id: `q:${url}:${f.q}`, type: "question", title: f.q, url: toText(url, f.q), desc: clip(f.a), parent: p.title });
  }

  /* 5. Guides and comparisons */
  for (const g of guides) {
    const url = `/guides/${g.slug}`;
    add({ id: `guide:${g.slug}`, type: "guide", title: g.title, url, desc: clip(g.intro), keys: `${g.eyebrow} ${g.sections.map((x) => x.title).join(" ")}`, date: g.updated });
    for (const f of g.faqs) add({ id: `q:${url}:${f.question}`, type: "question", title: f.question, url: toText(url, f.question), desc: clip(f.answer), parent: g.title });
  }
  for (const c of comparisons) {
    const url = `/compare/${c.slug}`;
    add({ id: `compare:${c.slug}`, type: "guide", title: c.h1 ?? c.navLabel, url, desc: clip(c.verdict || c.intro), keys: `compare comparison versus vs alternative ${c.competitor} ${c.competitorShort}`, date: c.updated });
    for (const f of c.faqs) add({ id: `q:${url}:${f.question}`, type: "question", title: f.question, url: toText(url, f.question), desc: clip(f.answer), parent: c.navLabel });
  }

  /* 6. Case studies */
  for (const c of publishedCaseStudies()) {
    add({ id: `case:${c.id}`, type: "case", title: `Case study: ${c.client}`, url: `/case-studies/${c.id}`, desc: clip(c.summary), keys: `${c.industry} ${c.location} ${c.services.join(" ")} results proof`, meta: `${c.industry} · ${c.location}` });
  }

  /* 7. Pricing and handbook questions */
  for (const f of pricingFaqs) add({ id: `q:/pricing:${f.id}`, type: "question", title: f.q, url: `/pricing#faq-${f.id}`, desc: clip(f.a), parent: "Pricing" });
  for (const f of handbookFaqs) add({ id: `q:${handbookMeta.path}:${f.question}`, type: "question", title: f.question, url: toText(handbookMeta.path, f.question), desc: clip(f.answer), parent: handbookMeta.label });

  /* One entry per id. */
  const seen = new Set<string>();
  return docs.filter((d) => !seen.has(d.id) && !!seen.add(d.id));
}
