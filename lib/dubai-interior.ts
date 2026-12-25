/**
 * Dubai interior-design landing page (/interior-design-marketing-dubai) — one source for
 * its facts, so the page, the form and the schema never drift.
 *
 * The 5% rate is a special offer the owner set for this industry (Nov 2026): the standard
 * Growth Partnership is up to 10% of eligible revenue (lib/partnership.ts). Everything else about the
 * partnership follows lib/partnership.ts.
 */

import { partnership } from "./partnership";

export const dubaiOffer = {
  path: "/interior-design-marketing-dubai",
  /** The industry rate — half of the standard fee. */
  feePercent: 5,
  standardPercent: partnership.feePercent,
  currency: "AED",
  minimumTermMonths: partnership.minimumTermMonths,
  noticeDays: partnership.noticeDays,
  auditReplyHours: partnership.auditReplyHours,
} as const;

export const claudeMinMonths = 3;
export const claudePlans: readonly { name: string; price: string; note: string; recommended?: boolean }[] = [
  { name: "Starter", price: "£20", note: "Lowest cost. The slowest build, with less content produced." },
  { name: "Pro", price: "£100", note: "A faster build and more content and development work." },
  { name: "Max", price: "$200", note: "The fastest route to launch and the most content. Our recommended start.", recommended: true },
];

export type Keyword = { term: string; volume: number; kd: number };

/** Buyer-intent searches only (people hiring a designer). Courses, jobs and salaries are left out on purpose. */
export const demandGroups: { id: string; title: string; blurb: string; keywords: Keyword[] }[] = [
  {
    id: "firms",
    title: "Hiring a design company",
    blurb: "People comparing studios right now.",
    keywords: [
      { term: "interior design companies in dubai", volume: 6600, kd: 30 },
      { term: "interior designer dubai", volume: 1600, kd: 26 },
      { term: "top 10 interior design companies in dubai", volume: 390, kd: 30 },
      { term: "best interior designer in dubai", volume: 260, kd: 28 },
      { term: "interior design services dubai", volume: 170, kd: 7 },
      { term: "interior design studio dubai", volume: 170, kd: 30 },
    ],
  },
  {
    id: "villa",
    title: "Villa and home projects",
    blurb: "High-value residential fit-outs.",
    keywords: [
      { term: "villa interior design dubai", volume: 260, kd: 9 },
      { term: "villa interior design in dubai", volume: 260, kd: 22 },
      { term: "dubai villa interior design", volume: 260, kd: 5 },
      { term: "villa interior design companies in dubai", volume: 90, kd: 23 },
      { term: "home interior design dubai", volume: 170, kd: 30 },
      { term: "residential interior design in dubai", volume: 170, kd: 26 },
      { term: "apartment interior design dubai", volume: 70, kd: 8 },
    ],
  },
  {
    id: "commercial",
    title: "Office and retail fit-outs",
    blurb: "Companies with a budget and a deadline.",
    keywords: [
      { term: "office interior design dubai", volume: 720, kd: 14 },
      { term: "office interior design companies in dubai", volume: 480, kd: 24 },
      { term: "retail interior design companies in dubai", volume: 30, kd: 12 },
    ],
  },
  {
    id: "hospitality",
    title: "Restaurant and hospitality",
    blurb: "Cafés, restaurants, hotels, salons.",
    keywords: [
      { term: "restaurant interior designer dubai", volume: 480, kd: 10 },
      { term: "hospitality interior design dubai", volume: 320, kd: 16 },
      { term: "dubai restaurant interior design", volume: 50, kd: 13 },
      { term: "salon interior design dubai", volume: 30, kd: 2 },
    ],
  },
  {
    id: "kitchen",
    title: "Kitchens",
    blurb: "A single-room project that leads to more.",
    keywords: [{ term: "kitchen interior design dubai", volume: 480, kd: 21 }],
  },
];

export const sumVolume = (keywords: Keyword[]) => keywords.reduce((total, k) => total + k.volume, 0);
export const totalBuyerVolume = demandGroups.reduce((total, g) => total + sumVolume(g.keywords), 0);
export const allBuyerKeywords = demandGroups.flatMap((g) => g.keywords);
export const averageBuyerKd = Math.round(allBuyerKeywords.reduce((total, k) => total + k.kd, 0) / allBuyerKeywords.length);

export const projectTypes = ["Villas and homes", "Offices", "Restaurants and hospitality", "Retail", "A mix of everything"] as const;

export const dubaiFaqs = [
  {
    question: "Is it really only 5% of paid invoices?",
    answer:
      "Our commission is 5% of the full client invoice, charged only after that client has paid you. There is no upfront fee and no fixed monthly fee; third-party costs are agreed in writing first.",
  },
  {
    question: "What counts as a result you pay for?",
    answer:
      "All three must be true: the client first reached you through the marketing we built and run, the work went ahead, and you were paid for it. A click, an enquiry, a call or a booked meeting is never a result and never earns a fee on its own.",
  },
  {
    question: "Projects take months to pay. How does that work?",
    answer:
      "We are paid when you are, never before. Many projects are paid as a deposit and then in stages, so your signed agreement states exactly which payments the fee applies to and when it falls due. If a payment is refunded, reversed or the project is cancelled, no fee is due on the money you return, and a fee already paid is credited against the next settlement.",
  },
  {
    question: "Do you work in Arabic as well as English?",
    answer:
      "Yes. We have built an English and Arabic website for a UAE client, and we can plan yours the same way if your clients search in both languages.",
  },
  {
    question: "How soon will I see enquiries?",
    answer:
      "Google Ads can start bringing enquiries within weeks of launch. Search rankings take longer, usually months, and we do not guarantee positions. We tell you what we expect for your market after the written assessment, before you commit to anything.",
  },
  {
    question: "Will you work with my competitors too?",
    answer:
      "During an active exclusive partnership we generally do not work with a competing studio in the same agreed territory. The territory is defined in writing when we sign; not every area is automatically exclusive.",
  },
  {
    question: "Who owns the website and accounts?",
    answer:
      "You do. Your domain, website, Google Business Profile and ad accounts stay in your name. You pay your domain and any ad spend directly, with nothing marked up.",
  },
  {
    question: "What if I want to stop?",
    answer:
      "The initial term is 12 months with a review every quarter, then month to month with 30 days' written notice. The signed agreement covers the rest.",
  },
];
