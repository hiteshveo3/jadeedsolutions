export type SearchType = "page" | "service" | "industry" | "article" | "section" | "guide" | "case" | "question";

export type SearchDoc = {
  id: string;
  type: SearchType;
  title: string;
  url: string;
  desc: string;
  /** Words people use for this page that are not in its title; weighted above the title, as they name what the page is for. */
  alias?: string;
  /** Extra words that should find this result but are not shown. */
  keys?: string;
  /** Page this result lives in (article sections, FAQ answers). */
  parent?: string;
  /** Short line under the title, e.g. "SEO · 12 min read". */
  meta?: string;
  date?: string;
};

/** Display order and names of the result groups. */
export const TYPE_ORDER: SearchType[] = ["service", "page", "industry", "question", "article", "section", "guide", "case"];
export const TYPE_LABEL: Record<SearchType, string> = {
  service: "Services",
  page: "Pages",
  industry: "Industries",
  question: "Questions",
  article: "Articles",
  section: "In articles",
  guide: "Guides and comparisons",
  case: "Case studies",
};
