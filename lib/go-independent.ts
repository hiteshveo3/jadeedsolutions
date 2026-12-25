/* Go Independent (London kitchens and joinery, 5% track). All page copy and numbers live
   here so wording changes in one place. Separate from lib/partnership.ts on purpose: the
   main site's 10% model is unchanged. Not on the page until approved: reply times, set-up
   durations, VAT / deposit / attribution / termination specifics. */

export const giRate = 0.05;

export const giHeroPhoto = {
  // Unsplash License (free catalogue), verified 7 Dec 2026 on the photo page.
  src: "https://images.unsplash.com/photo-1779031242515-205111711b23?auto=format&fit=crop&w=1400&h=1300&q=80",
  alt: "A joiner shaping a timber board with hand tools at a workshop bench",
  photographer: "Minh Đức",
  sourceUrl: "https://unsplash.com/photos/carpenter-working-on-wood-with-tools-in-workshop-lQIUbkn6jj4",
};

export const giFacts = [
  { value: "£0", label: "Upfront agency fee" },
  { value: "£0", label: "Fixed monthly fee" },
  { value: "5%", label: "Of eligible invoices" },
];

export const giTrades = ["Fitted kitchens", "Bespoke joinery", "Fitted wardrobes", "Alcove and media units", "Staircases"];

export const giWeRun = ["Website and gallery updates", "Business Profile and local pages", "Review requests", "Monthly enquiry report", "Quarterly review"];
export const giYouRun = ["Quoting and pricing", "The work and your suppliers", "Insurance and certificates", "Customer service", "Anything that costs you money"];

export const giCalc = { min: 2000, max: 60000, step: 500, initial: 20000, examples: [8000, 20000, 45000] };

export const giCompare = {
  columns: ["Go Independent", "Trade platforms", "Conventional agency"] as const,
  rows: [
    { label: "Upfront cost", values: ["£0", "Varies; often a joining fee or credits", "Often a set-up or project fee"] },
    { label: "Ongoing cost", values: ["5% of eligible invoices", "Often per lead or a subscription", "Often a monthly retainer"] },
    { label: "What you build", values: ["Your own brand, site and profiles", "A profile on their platform", "Depends on the contract"] },
    { label: "How enquiries arrive", values: ["Directly to you", "Through the platform; some are shared", "Directly to you"] },
    { label: "Often suits", values: ["Owners building for the long term", "Filling the diary quickly", "A set monthly budget"] },
  ] as { label: string; values: [string, string, string] }[],
};

export const giStages = [
  { title: "Understand and establish", text: "A call about your work, areas and goals. You read the full agreement before anything starts." },
  { title: "Build and launch", text: "Brand, website, Business Profile and dashboard, built from your photos and details." },
  { title: "Develop visibility", text: "Local pages, reviews and profiles grow how often you're found. Every enquiry is logged." },
  { title: "Improve and grow", text: "We act on what your enquiries show: what to change, and which areas and services to add." },
];

export const giTeam = [
  { name: "Sameer Ahmad Basra", role: "Founder", focus: "Designs each partnership and how results are counted", photo: "/team/sameer-ahmad-basra-2026.jpg" },
  { name: "Asad Waqas", role: "Growth and Automation", focus: "Enquiry follow-up, booking and tracking systems", photo: "/team/asad-waqas.jpg" },
  { name: "Aqeel Ahmad", role: "Website and Conversion", focus: "Websites, enquiry forms and off-page SEO", photo: "/team/aqeel-ahmad.jpg" },
];

export const giExperience = [
  { region: "UK", sector: "Removals", client: "Alpha Movers", where: "London and Croydon", did: ["Website", "Local search"] },
  // Name and live-site link only (proof.ts permission): no logo, screenshots or figures.
  { region: "UAE", sector: "Furniture and interiors", client: "Al Tareeq Decor", where: "Sharjah", did: ["Website design", "Development"], url: "https://altareeqdecor.ae" },
];

export const giFaq = [
  {
    q: "Who can apply?",
    a: "Kitchen fitters, joiners and fitted-furniture makers in London, ideally with around five years' experience, who don't yet have an established business website. If you have less experience, apply anyway: we review those cases by hand.",
  },
  {
    q: "Can I keep my job, subcontracting or trade-platform work?",
    a: "Yes. Nothing stops you doing other work. Our fee applies only to eligible work: paid jobs from customers who found you through the channels we build and run. Work from your existing customers doesn't count. The agreement sets out exactly what does.",
  },
  {
    q: "Why does the 5% continue after the website is built?",
    a: "Because the work continues. We keep your profile, pages and gallery current, send review requests, log enquiries and review results with you every quarter. The fee is tied to work your customers have actually paid for, not to time.",
  },
  {
    q: "What if it takes months to build up enquiries?",
    a: "It may. Being found locally builds gradually, and we don't promise a timeline or a number of enquiries. With no monthly fee, a slow start doesn't cost you agency fees, and each quarterly review looks at what to change.",
  },
  {
    q: "What other costs will I have?",
    a: "Your domain and hosting, in your name, and any third-party tools you agree to. We'll show you those costs before anything is bought. Your normal running costs, such as materials, tools, insurance and accounting, stay yours.",
  },
  {
    q: "Do I need my own workshop?",
    a: "No. We need to know the areas you cover and see examples of your work. Whether you work from a workshop or on site is up to you.",
  },
  {
    q: "What happens if the agreement ends?",
    a: "The agreement runs for 12 months with quarterly reviews, and it explains how either side can end it and what happens next. Your domain and business profiles are set up in your name. You'll read every term before you sign.",
  },
];

/* Application. Website first: an established business website is an exclusion, so an
   unsuitable applicant stops after one question. */
export const giForm = {
  website: [
    { value: "none", label: "No" },
    { value: "social", label: "Only social media or directory profiles" },
    { value: "established", label: "Yes, an established business website" },
  ],
  trade: [
    { value: "kitchens", label: "Kitchens" },
    { value: "joinery", label: "Joinery and carpentry" },
    { value: "fitted", label: "Fitted furniture and wardrobes" },
    { value: "other", label: "Something else" },
  ],
  years: [
    { value: "under3", label: "Under 3 years" },
    { value: "3to4", label: "3 to 4 years" },
    { value: "5to9", label: "5 to 9 years" },
    { value: "10plus", label: "10 years or more" },
  ],
  situation: [
    { value: "planning", label: "Planning to go independent" },
    { value: "new", label: "Independent for under 2 years" },
    { value: "established", label: "Independent for 2 years or more" },
  ],
  contactMethod: [
    { value: "phone", label: "Phone" },
    { value: "whatsapp", label: "WhatsApp" },
    { value: "email", label: "Email" },
  ],
} as const;

export const giQuestions = [
  { key: "website", title: "Do you already have a business website?", hint: "Social media and directory profiles don't count." },
  { key: "trade", title: "What's your main trade?" },
  { key: "years", title: "How long have you done this work?" },
  { key: "situation", title: "Where are you with going independent?" },
] as const;

export type GiStep1 = { website: string; trade: string; years: string; situation: string };

/** Fit flags only: nobody is rejected automatically except an established website,
 *  which is routed to the general enquiry form. Around five years' experience is the
 *  approved preference; anything else goes to manual review. */
export function giFit(a: GiStep1): "fit" | "manual_review" | "website_exclusion" {
  if (a.website === "established") return "website_exclusion";
  if (a.trade === "other" || a.years === "under3" || a.years === "3to4" || a.situation === "established") return "manual_review";
  return "fit";
}

export const gbp = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;
