/* One place that builds the application / contact link from a city page, so every city button
   (and the area check) carries the same trade, market and area. Only catalogue keys go in the
   address; the entry helpers in ./entry.ts read them back and ignore anything else. */
const tradeOf: Record<string, string> = {
  "seo-for-cleaners": "cleaning",
  "seo-for-plumbers": "plumbing",
  "seo-for-uk-removals": "removals",
};

export type CityLinkInput = { nicheSlug: string; country: string; citySlug: string; where?: string };

export function cityApplicationHref({ nicheSlug, country, citySlug, where }: CityLinkInput, page: "/contact" | "/apply" = "/contact") {
  const params = new URLSearchParams({ from: page === "/contact" ? "contact" : "area", service: "partnership" });
  const trade = tradeOf[nicheSlug];
  if (trade) params.set("example", trade);
  params.set("market", country);
  params.set("area", citySlug);
  const clean = cleanWhere(where);
  if (clean) params.set("where", clean);
  return `${page}?${params}`;
}

/** What the visitor typed in the area box: short, plain characters only. */
export function cleanWhere(text?: string | null) {
  return (text ?? "").replace(/[^\p{L}\p{N} ,.'’-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 60);
}
