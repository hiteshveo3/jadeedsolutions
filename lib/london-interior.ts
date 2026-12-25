/**
 * London interior-design landing page (/interior-design-marketing-london). Same offer as the
 * Dubai page (lib/dubai-interior.ts): 5% of paid invoices, the industry rate the owner set
 * in Nov 2026, against our standard 10%. Keyword volumes are Semrush, UK database, monthly
 * searches (pasted by the owner). Buyer-intent searches only — internships, courses and
 * web-design terms are left out. No guaranteed rankings, no invented results.
 */

import { dubaiOffer, type Keyword } from "./dubai-interior";

export const londonOffer = { ...dubaiOffer, path: "/interior-design-marketing-london", currency: "£" } as const;

export const londonDemandGroups: { id: string; title: string; blurb: string; keywords: Keyword[] }[] = [
  {
    id: "prime",
    title: "Prime central London",
    blurb: "Mayfair, Chelsea, Belgravia and the rest.",
    keywords: [
      { term: "interior design mayfair", volume: 320, kd: 9 },
      { term: "interior designer chelsea", volume: 320, kd: 14 },
      { term: "interior designers mayfair", volume: 260, kd: 8 },
      { term: "interior designer belgravia", volume: 210, kd: 7 },
      { term: "interior design kensington", volume: 210, kd: 9 },
      { term: "interior design marylebone", volume: 210, kd: 10 },
      { term: "interior designer knightsbridge", volume: 170, kd: 9 },
      { term: "luxury interior design chelsea", volume: 170, kd: 11 },
      { term: "interior design belgravia", volume: 170, kd: 7 },
      { term: "interior design fulham", volume: 140, kd: 6 },
      { term: "interior designer hampstead", volume: 140, kd: 9 },
    ],
  },
  {
    id: "areas",
    title: "North, west, east and south London",
    blurb: "Homeowners searching by area.",
    keywords: [
      { term: "interior designer north london", volume: 210, kd: 8 },
      { term: "interior designer west london", volume: 210, kd: 6 },
      { term: "interior designers west london", volume: 170, kd: 6 },
      { term: "interior designers north london", volume: 140, kd: 8 },
      { term: "interior design west london", volume: 110, kd: 8 },
      { term: "interior design south london", volume: 110, kd: 6 },
      { term: "interior design north london", volume: 90, kd: 10 },
      { term: "interior designer east london", volume: 90, kd: 9 },
    ],
  },
  {
    id: "luxury",
    title: "Luxury and residential",
    blurb: "Big-budget homes, ready to hire.",
    keywords: [
      { term: "british interior designers", volume: 320, kd: 9 },
      { term: "affordable interior designers london", volume: 260, kd: 15 },
      { term: "residential interior design london", volume: 170, kd: 12 },
      { term: "luxury interiors uk", volume: 170, kd: 3 },
      { term: "luxury interior designers in london", volume: 110, kd: 6 },
      { term: "interior designer studio", volume: 110, kd: 3 },
      { term: "hire interior designer", volume: 90, kd: 8 },
    ],
  },
  {
    id: "homecounties",
    title: "Surrey and the home counties",
    blurb: "Wealthy commuter belt, less competition.",
    keywords: [
      { term: "interior design surrey", volume: 260, kd: 13 },
      { term: "interior designers surrey uk", volume: 170, kd: 15 },
      { term: "surrey interior design", volume: 170, kd: 11 },
      { term: "interior designer cotswolds", volume: 170, kd: 12 },
      { term: "interior design berkhamsted", volume: 140, kd: 13 },
      { term: "interior designer guildford", volume: 110, kd: 9 },
    ],
  },
  {
    id: "commercial",
    title: "Commercial and hospitality",
    blurb: "Offices, restaurants, hotels and leisure.",
    keywords: [
      { term: "office decorators london", volume: 140, kd: 14 },
      { term: "commercial workspace designers", volume: 110, kd: 10 },
      { term: "leisure fit out london", volume: 110, kd: 4 },
      { term: "restaurant interior design london", volume: 90, kd: 5 },
      { term: "hotel interior designers uk", volume: 90, kd: 12 },
      { term: "restaurant interior designers uk", volume: 90, kd: 13 },
      { term: "show home designers", volume: 90, kd: 13 },
    ],
  },
  {
    id: "research",
    title: "Near me and cost searches",
    blurb: "People deciding who to call and what to budget.",
    keywords: [
      { term: "interior design near me", volume: 1300, kd: 13 },
      { term: "how much does an interior designer cost", volume: 480, kd: 6 },
      { term: "interior designer cost", volume: 480, kd: 8 },
      { term: "how much does it cost for an interior designer", volume: 260, kd: 5 },
      { term: "how much do interior designers cost", volume: 110, kd: 4 },
    ],
  },
];

export const londonTotalVolume = londonDemandGroups.reduce((t, g) => t + g.keywords.reduce((s, k) => s + k.volume, 0), 0);
const all = londonDemandGroups.flatMap((g) => g.keywords);
export const londonAverageKd = Math.round(all.reduce((t, k) => t + k.kd, 0) / all.length);

export const londonFaqs = [
  {
    question: "Is it really only 5% of paid invoices?",
    answer:
      "Our commission is 5% of the full client invoice, charged only after that client has paid you. There is no upfront fee and no fixed monthly fee; third-party costs are agreed in writing first.",
  },
  {
    question: "What counts as a result you pay for?",
    answer:
      "All three must be true: the client first reached you through the marketing we built and run, the work went ahead, and you were paid for it. A click, an enquiry, a call or a booked consultation is never a result and never earns a fee on its own.",
  },
  {
    question: "Design projects pay in stages. How does that work?",
    answer:
      "We are paid when you are, never before. Many projects are paid as a deposit and then in stages, so your signed agreement states exactly which payments the fee applies to and when it falls due. If a payment is refunded, reversed or the project is cancelled, no fee is due on the money you return, and a fee already paid is credited against the next settlement.",
  },
  {
    question: "Can you target specific London areas, like Mayfair or Chelsea?",
    answer:
      "Yes. People search by neighbourhood, so we build pages and Google Business Profile signals around the areas you want to win, for example Mayfair, Chelsea, Kensington or Surrey. We agree the territory with you in writing.",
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
] as const;
