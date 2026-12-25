import { cities } from "@/lib/cities";

export const industryIds = [
  "furniture", "interior", "removals", "cleaning", "plumbing", "curtains", "beauty", "trades",
] as const;

export type IndustryId = (typeof industryIds)[number];
export type Place = { name: string; country: "UK" | "USA" | "Canada" | "UAE"; slug?: string };

const keywords: Record<IndustryId, string[]> = {
  furniture: "furniture custom bespoke joinery joiners carpentry carpenters kitchens cabinets cabinetmakers wardrobes woodwork fitters fitted".split(" "),
  interior: "interiors designers design renovations renovating decorators decoration remodelling remodeling fit fitout out".split(" "),
  removals: "moving movers removals relocation man van packing storage".split(" "),
  cleaning: "cleaners cleaning maintenance housekeeping maids deep carpet commercial domestic tenancy end house".split(" "),
  plumbing: "plumbers plumbing home boiler heating engineers drains drainage repairs".split(" "),
  curtains: "curtains blinds shutters drapes window coverings".split(" "),
  beauty: "beauty personal care salons hairdressers hair barbers spas nails skincare makeup".split(" "),
  trades: "trades contractors electricians electrical roofers roofing builders building construction hvac ac air conditioning landscaping landscapers gardeners handymen handyman locksmiths painters painting decorators pest control".split(" "),
};

/* The actual trade a visitor typed, carried to the form by a fixed key (brief F08). Groups such as
   "trades" have one picture, but an electrician is never filed as building work. `form` is the matching
   trade on the application form; without one the label goes to "Another service". */
export const specificTrades = {
  "fitted-kitchens": { label: "Fitted kitchens", form: "Fitted kitchens", words: ["kitchen", "kitchens", "fitters"] },
  building: { label: "Building and renovation", form: "Building and renovation", words: ["builders", "building", "construction", "renovation", "extensions"] },
  electrician: { label: "Electrician", words: ["electricians", "electrical"] },
  landscaping: { label: "Landscaping and gardening", words: ["landscapers", "landscaping", "gardeners", "gardening"] },
  roofing: { label: "Roofing", words: ["roofers", "roofing"] },
  hvac: { label: "Heating and air conditioning", words: ["hvac", "ac", "air", "conditioning"] },
  handyman: { label: "Handyman services", words: ["handymen", "handyman"] },
  locksmith: { label: "Locksmith", words: ["locksmiths"] },
  painting: { label: "Painting and decorating", words: ["painters", "painting", "decorators"] },
  "pest-control": { label: "Pest control", words: ["pest"] },
} as const satisfies Record<string, { label: string; form?: string; words: readonly string[] }>;
export type SpecificTrade = keyof typeof specificTrades;

function normalise(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f.'’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export const countries: Place[] = [
  { name: "United Kingdom", country: "UK" },
  { name: "United States", country: "USA" },
  { name: "Canada", country: "Canada" },
  { name: "United Arab Emirates", country: "UAE" },
];

// Only UK and US cities have landing-page slugs. Other places support enquiries.
const locations: Place[] = [
  ...cities.map(({ name, country, slug }) => ({ name, country, slug })),
  ...["Dubai", "Abu Dhabi", "Sharjah"].map(name => ({ name, country: "UAE" as const })),
  ...["Toronto", "Vancouver", "Montréal", "Calgary", "Ottawa"].map(name => ({ name, country: "Canada" as const })),
];

// Match whole place names first so "New York" takes precedence over "York".
const cityNames = locations.map(place => ({ place, key: normalise(place.name) }))
  .sort((a, b) => b.key.length - a.key.length);

export function matchIndustries(input: string): { ids: IndustryId[]; place?: Place; detail?: SpecificTrade } {
  if (!input.trim()) return { ids: [...industryIds] };
  let query = normalise(input)
    .replace(/\b(uk|great britain)\b/g, "united kingdom")
    .replace(/\b(us|usa|united states of america)\b/g, "united states")
    .replace(/\buae\b/g, "united arab emirates")
    .replace(/\bnyc\b/g, "new york")
    .replace(/\bkingston upon hull\b/g, "hull")
    .replace(/\bdrain cleaning\b/g, "drainage")
    .replace(/\b(hvac|ac|air conditioning) repair\b/g, "hvac")
    .replace(/\b(home|house|flat|office|furniture) (movers?|moving|removals?)\b/g, "removals")
    .replace(/\bremoval\b/g, "removals");

  const country = countries.find(c => ` ${query} `.includes(` ${normalise(c.name)} `));
  if (country) query = query.replace(normalise(country.name), "").trim();
  const city = cityNames.find(({ key, place }) =>
    (!country || place.country === country.country) && ` ${query} `.includes(` ${key} `));
  if (city) query = query.replace(city.key, "").trim();
  let place = city?.place ?? country;
  const terms = query.split(" ").filter(t => t && !/^(in|the|and|near|me|my|local|best|of|for|a|an|company|companies|business|services?)$/.test(t));
  // A term matches a keyword by prefix, in its plural or singular form ("cleaner", "carpets").
  const forms = (term: string) => [term, term.replace(/(es|s)$/, ""), term.replace(/s$/, "")].filter(f => f.length > 1);
  const matches = (parts: string[]) => industryIds.filter(id =>
    parts.every(term => forms(term).some(f => keywords[id].some(word => word.startsWith(f)))));
  let ids = matches(terms);

  // A unique trailing city prefix also works while typing, including "cleaner new yo".
  if (!city && !ids.length) {
    for (let n = Math.min(terms.length, 3); n > 0; n--) {
      const prefix = terms.slice(-n).join(" ");
      if (prefix.length < 3) continue;
      const hits = cityNames.filter(({ key, place }) =>
        (!country || place.country === country.country) && key.startsWith(prefix));
      if (hits.length === 1) {
        place = hits[0].place;
        ids = matches(terms.slice(0, -n));
        break;
      }
    }
  }
  if (!place && !terms.length) return { ids: [] };
  const detail = (Object.keys(specificTrades) as SpecificTrade[]).find(key =>
    terms.some(term => (specificTrades[key].words as readonly string[]).some(word => forms(term).some(f => word.startsWith(f) && f.length >= 3))));
  const out: { ids: IndustryId[]; place?: Place; detail?: SpecificTrade } = { ids };
  if (place) out.place = place;
  if (detail) out.detail = detail;
  return out;
}
