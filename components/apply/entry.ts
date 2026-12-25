import { cities } from "@/lib/cities";
import { countries, industryIds, specificTrades, type IndustryId, type Place, type SpecificTrade } from "@/components/home-afs/industrySearch";
import { examples } from "@/components/home-afs/industryExamples";
import { empty, NOT_TRADING, OTHER_TRADE, trades, type Data, type Need, type Placement } from "./application";
import { getPackage } from "./catalog";
import { cleanWhere } from "./cityLink";

const sources: Placement[] = ["home", "article", "area", "band", "contact", "apply"];

// Only public catalogue keys may cross pages. A search string, a form answer
// or an arbitrary URL parameter must never become an application prefill.
const areas = [
  ...cities,
  ...["Dubai", "Abu Dhabi", "Sharjah"].map(name => ({ name, country: "UAE", slug: name.toLowerCase().replace(" ", "-") })),
  ...["Toronto", "Vancouver", "Montréal", "Calgary", "Ottawa"].map(name => ({ name, country: "Canada", slug: name.toLowerCase().replace("é", "e") })),
];

/* Industry card → form trade, by id, never by picture file name (brief F08). Groups without a form
   trade of their own go to "Another service" with their name, so nothing is silently re-filed. */
const formTrade: Partial<Record<IndustryId, string>> = {
  furniture: "Furniture, joinery and wardrobes",
  interior: "Interior design",
  curtains: "Curtains and blinds",
  removals: "Removals",
  cleaning: "Cleaning",
};
const isTrade = (key: string | null): key is SpecificTrade => !!key && Object.hasOwn(specificTrades, key);

export function exampleApplicationHref(industry: IndustryId, place?: Place, detail?: SpecificTrade) {
  const params = new URLSearchParams({ from: "home", service: "partnership" });
  if (industryIds.includes(industry)) params.set("example", industry);
  if (detail && isTrade(detail)) params.set("trade", detail);
  const country = countries.find(c => c.country === place?.country);
  if (country) {
    params.set("market", country.country);
    const area = areas.find(a => a.country === country.country && a.name === place?.name);
    if (area) params.set("area", area.slug);
  }
  return "/apply?" + params;
}

// What brought the visitor here. Only these keys, or a plain number, ever become a note;
// the visitor sees it in the optional notes box and can change or remove it.
const offers: Record<string, string> = {
  "london-start": "I am interested in the London start-up offer (5% share).",
  review: "I am asking for the preliminary written review.",
};
function contextOf(params: URLSearchParams) {
  const amount = /^[1-9]\d{2,6}$/.test(params.get("amount") ?? "") ? Number(params.get("amount")) : 0;
  const offer = Object.hasOwn(offers, params.get("offer") ?? "") ? params.get("offer")! : "";
  const where = cleanWhere(params.get("where"));
  // The homepage estimator sends "<jobs>x<job value>" (brief F14). Digits only; the visitor sees and can edit the note.
  const m = /^([1-9]\d?)x([1-9]\d{1,5})$/.exec(params.get("est") ?? "");
  const est = m ? { jobs: Number(m[1]), value: Number(m[2]) } : null;
  const note = [where && `Area I asked about: ${where}.`, offer && offers[offer], amount && `From the pricing calculator: an example of £${amount.toLocaleString("en-GB")} a month in collected revenue (an estimate, not a result).`, est && `From the homepage estimate: ${est.jobs} extra ${est.jobs === 1 ? "job" : "jobs"} a month at £${est.value.toLocaleString("en-GB")} (about £${(est.jobs * est.value).toLocaleString("en-GB")} a month if collected). An estimate, not a result.`].filter(Boolean).join(" ");
  return { amount, offer, where, est, note };
}

// Rebuild the sign-in return link from site-owned identifiers only. Never pass
// the incoming query string through to login, even when it came from our site.
export function applicationReturnHref(params: URLSearchParams, need: Need, key = "", fallback: Placement = "apply") {
  const from = sources.find(source => source === params.get("from")) ?? fallback;
  const next = new URLSearchParams({ from, service: need });
  if (need === "partnership") {
    const journey = params.get("journey");
    if (journey === "start" || journey === "grow") next.set("journey", journey);
    const example = industryIds.find(id => id === params.get("example"));
    if (example) next.set("example", example);
    const trade = params.get("trade");
    if (isTrade(trade)) next.set("trade", trade);
    const market = countries.find(c => c.country === params.get("market"));
    if (market) {
      next.set("market", market.country);
      const area = areas.find(a => a.country === market.country && a.slug === params.get("area"));
      if (area) next.set("area", area.slug);
    }
  } else {
    const item = getPackage(key);
    if (item?.need === need) next.set("package", item.key);
  }
  const { amount, offer, where, est } = contextOf(params);
  if (est) next.set("est", `${est.jobs}x${est.value}`);
  if (where) next.set("where", where);
  if (amount) next.set("amount", String(amount));
  if (offer) next.set("offer", offer);
  return (fallback === "contact" ? "/contact?" : "/apply?") + next;
}

export function readApplicationEntry(params: URLSearchParams, fallback: Placement = "apply"): {
  data: Data; placement: Placement; skipService: boolean;
} {
  const placement = sources.find(source => source === params.get("from")) ?? fallback;
  const service = params.get("service");
  const data = { ...empty };
  if (service !== "partnership" && service !== "software" && service !== "package") {
    return { data, placement, skipService: false };
  }
  data.need = service;
  data.goals = contextOf(params).note;
  if (service === "partnership") {
    // Start / Grow from the menu or a card shows in the form (brief F16): a new business starts as
    // "Not trading yet"; both paths are named in the notes box, which the visitor can edit.
    const journey = params.get("journey");
    if (journey === "start") data.revenue = NOT_TRADING;
    if (journey === "start" || journey === "grow") {
      data.goals = [journey === "start" ? "Path: starting a business." : "Path: growing an existing business.", data.goals].filter(Boolean).join(" ");
    }
    const example = industryIds.find(key => key === params.get("example"));
    const detail = params.get("trade");
    if (isTrade(detail)) {
      // The trade the visitor actually searched for wins over the card's group.
      const specific: { label: string; form?: string } = specificTrades[detail];
      const form = specific.form && trades.find(t => t.name === specific.form);
      data.trade = form ? form.name : OTHER_TRADE;
      if (!form) data.industry = specific.label;
    } else if (example) {
      const name = formTrade[example];
      data.trade = name && trades.some(t => t.name === name) ? name : OTHER_TRADE;
      // Preserve specific groups such as plumbing when the form only has an
      // "Another service" option. No invented project or customer details.
      if (data.trade === OTHER_TRADE) data.industry = examples[example].name;
    }
    const market = countries.find(c => c.country === params.get("market"));
    if (market) {
      data.country = market.name;
      data.city = areas.find(a => a.country === market.country && a.slug === params.get("area"))?.name ?? market.name;
    }
  } else {
    const item = getPackage(params.get("package") ?? "");
    if (item?.need === service) data.package = item.key;
  }
  return { data, placement, skipService: true };
}
