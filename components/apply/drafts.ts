import { empty, isUS, NOT_TRADING, OTHER_TRADE, type Data, type Need } from "./application";
import { allowsSite } from "./catalog";

// Private answers live in the active tab's component only. A project draft
// has its own brief, while the business and service area belong to the owner.
function project(d: Data) {
  const { goals, site, scope, detail, capacity, deadline, jobs } = d;
  return { goals, site, scope, detail, capacity, deadline, jobs };
}
export const cleanDrafts = () => ({
  projects: new Map<string, ReturnType<typeof project>>(),
  packages: { partnership: "", software: "", package: "" } as Record<Need, string>,
  revenue: new Map<string, string>(), whatsapp: "", trade: "", industry: "", redesignSite: "",
});
type Drafts = ReturnType<typeof cleanDrafts>;

export function updateAnswer<K extends keyof Data>(d: Data, field: K, value: Data[K], cache: Drafts): Data {
  if (value === d[field]) return d;
  const next = { ...d, [field]: value };
  if (field !== "consent") next.consent = false;
  if (field === "need" || field === "package") {
    cache.projects.set(d.package || d.need, project(d));
    if (field === "need") {
      cache.packages[d.need] = d.package;
      next.package = cache.packages[next.need];
      if (d.need === "partnership") {
        cache.trade = d.trade;
        cache.industry = d.industry;
        cache.revenue.set(d.country, d.revenue);
        next.trade = OTHER_TRADE;
        next.industry = d.industry || d.trade;
      } else if (next.need === "partnership") {
        next.trade = cache.trade || (d.industry ? OTHER_TRADE : "");
        next.industry = cache.trade ? cache.industry : d.industry;
      }
      next.revenue = next.need === "partnership" ? cache.revenue.get(d.country) ?? "" : "";
    }
    Object.assign(next, cache.projects.get(next.package || next.need) ?? project(empty));
  } else if (field === "trade") {
    next.jobs = [];
    if (d.trade === OTHER_TRADE) cache.industry = d.industry;
    next.industry = value === OTHER_TRADE ? cache.industry : "";
  } else if (field === "industry") {
    next.trade = OTHER_TRADE;
    next.jobs = [];
  } else if (field === "scope") {
    if (d.package === "seo") next.detail = "";
  } else if (field === "detail" && d.package === "website") {
    if (allowsSite(d.package, d.detail)) cache.redesignSite = d.site;
    next.site = allowsSite(d.package, next.detail) ? cache.redesignSite : "";
  }
  return next;
}

export function updateArea(d: Data, city: string, country: string, cache: Drafts): Data {
  if (d.city === city && d.country === country) return d;
  const next = { ...d, city, country, consent: false };
  if (country !== d.country) {
    if (d.need === "partnership" && d.revenue !== NOT_TRADING) {
      cache.revenue.set(d.country, d.revenue);
      next.revenue = cache.revenue.get(country) ?? "";
    }
    if (d.country && !isUS(d.country)) cache.whatsapp = d.whatsapp;
    next.whatsapp = country && !isUS(country) ? cache.whatsapp : "";
  }
  return next;
}
