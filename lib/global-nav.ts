/* Global navigation: the single source for the header menus, footer and header search.
   Homepage sections use anchors; everything with its own page links to that page. */

export type NavLink = { label: string; href: string };

/** Icon keys map to icons in components/jadeed-global/MegaPanel.tsx. */
export type NavIcon =
  | "start" | "grow" | "check" | "route" | "approach" | "report" | "price" | "why" | "terms" | "question"
  | "website" | "seo" | "ads" | "creative" | "software" | "ai" | "bi" | "growth" | "tools" | "work"
  | "furniture" | "interior" | "curtains" | "removals" | "cleaning" | "beauty" | "plumbing" | "local" | "city"
  | "article" | "guide" | "video" | "compare" | "checklist" | "mistakes" | "customers";

export type MenuLink = NavLink & { icon: NavIcon };
export type MenuGroup = { title: string; links: MenuLink[] };
/** One mega menu (owner, 22 Dec 2026, laid out like the AFS Removals one): an overview, three columns of plain
 *  names, and the Jadeed AI card with a question that fits the menu. Every link is in the server's HTML. */
export type Menu = { id: string; lead: string; more: NavLink; groups: MenuGroup[]; ask: { title: string; text: string; question: string } };
export type NavItem = NavLink & { menu?: Menu };

const a = (home: string, id: string) => (home === "/" ? `/#${id}` : `${home}#${id}`);
/** The live site has one application page; homepage previews keep their own in-page form. */
const applyHref = (home: string) => (home === "/" ? "/apply?service=partnership" : a(home, "apply"));

const startHref = (home: string) => (home === "/" ? "/apply?from=home&service=partnership&journey=start" : a(home, "start"));
const growHref = (home: string) => (home === "/" ? "/apply?from=home&service=partnership&journey=grow" : a(home, "grow"));

/** Only published pages: preview and noindex pages stay out of the menus. */
export function mainNav(home = "/"): NavItem[] {
  return [
    {
      label: "Partnership", href: "/how-it-works",
      menu: {
        id: "partnership",
        lead: "We build and run your digital side, and take an agreed share of eligible paid jobs. Terms apply and may change.",
        more: { label: "How it works", href: "/how-it-works" },
        groups: [
          { title: "Start here", links: [
            { label: "Start your business", href: startHref(home), icon: "start" },
            { label: "Grow your business", href: growHref(home), icon: "grow" },
            { label: "Apply for partnership", href: applyHref(home), icon: "check" },
          ] },
          { title: "How we work", links: [
            { label: "Our approach", href: "/our-approach", icon: "approach" },
            { label: "Why not a monthly fee", href: "/why-partnership", icon: "why" },
            { label: "How reporting works", href: "/reporting", icon: "report" },
          ] },
          { title: "Money and terms", links: [
            { label: "Pricing", href: "/pricing", icon: "price" },
            { label: "Full terms", href: "/profit-share-handbook", icon: "terms" },
            { label: "Common questions", href: a(home, "faq"), icon: "question" },
          ] },
        ],
        ask: { title: "Is it right for you?", text: "Jadeed AI can explain the share, the terms and who can apply.", question: "How does the Growth Partnership work, and who can apply?" },
      },
    },
    {
      label: "Capabilities", href: "/services",
      menu: {
        id: "capabilities",
        lead: "Website, search, social media, software and AI, run as one connected system for service businesses.",
        more: { label: "All services", href: "/services" },
        groups: [
          { title: "Get found", links: [
            { label: "SEO and AI search", href: "/services/seo", icon: "seo" },
            { label: "Digital advertising", href: "/services/digital-advertising", icon: "ads" },
            { label: "Creative and social", href: "/services#digital-advertising", icon: "creative" },
          ] },
          { title: "Get booked", links: [
            { label: "Website development", href: "/services/web-development", icon: "website" },
            { label: "Software and apps", href: "/services/app-development", icon: "software" },
            { label: "AI and automation", href: home === "/" ? "/services" : a(home, "cap-ai"), icon: "ai" },
          ] },
          { title: "See what works", links: [
            { label: "Reporting", href: "/reporting", icon: "bi" },
            { label: "Free growth check", href: "/tools/growth-check", icon: "growth" },
            { label: "Client results", href: "/portfolio", icon: "work" },
          ] },
        ],
        ask: { title: "Not sure what you need?", text: "Tell Jadeed AI about your business and it will point you to the right place to start.", question: "Which of your services should a local service business start with?" },
      },
    },
    {
      label: "Industries", href: "/industries",
      menu: {
        id: "industries",
        lead: "Local businesses where skill and trust decide who gets the job, in the UK, US, Canada and UAE.",
        more: { label: "All industries", href: "/industries" },
        groups: [
          { title: "Home services", links: [
            { label: "Moving and removals", href: "/industries/seo-for-uk-removals", icon: "removals" },
            { label: "Cleaning companies", href: "/industries/seo-for-cleaners", icon: "cleaning" },
            { label: "Plumbers", href: "/industries/seo-for-plumbers", icon: "plumbing" },
            { label: "Local services", href: "/industries/seo-for-local-service-businesses", icon: "local" },
          ] },
          { title: "Interior design", links: [
            { label: "Interior design, London", href: "/interior-design-marketing-london", icon: "city" },
            { label: "Interior design, Dubai", href: "/interior-design-marketing-dubai", icon: "interior" },
          ] },
          { title: "See examples", links: [
            { label: "Furniture and joinery", href: a(home, "ind-furniture"), icon: "furniture" },
            { label: "Curtains and blinds", href: a(home, "ind-curtains"), icon: "curtains" },
            { label: "Beauty and care", href: a(home, "ind-beauty"), icon: "beauty" },
          ] },
        ],
        ask: { title: "Do you work with my trade?", text: "Name your trade and your area. Jadeed AI will tell you how we could help.", question: "Do you work with my trade and my area?" },
      },
    },
    {
      label: "Insights", href: "/blog",
      menu: {
        id: "insights",
        lead: "Plain guides, short films and free tools for people who run a service business.",
        more: { label: "All articles", href: "/blog" },
        groups: [
          { title: "Learn", links: [
            { label: "Articles", href: "/blog", icon: "article" },
            { label: "Guides", href: "/guides", icon: "guide" },
            { label: "Videos", href: "/videos", icon: "video" },
          ] },
          { title: "Popular reads", links: [
            { label: "2026 SEO checklist", href: "/blog/seo-checklist-2026", icon: "checklist" },
            { label: "Why enquiries don’t convert", href: "/blog/why-more-enquiries-do-not-mean-better-conversion", icon: "mistakes" },
            { label: "Leads or customers?", href: "/blog/recorded-lead-events-vs-actual-customers", icon: "customers" },
          ] },
          { title: "Decide", links: [
            { label: "Compare your options", href: "/compare", icon: "compare" },
            { label: "Free tools", href: "/tools", icon: "tools" },
            { label: "Which service first?", href: "/guides/website-seo-app-or-10-percent", icon: "route" },
          ] },
        ],
        ask: { title: "Looking for an answer?", text: "Ask in your own words. Jadeed AI answers from our own pages.", question: "How can a local service business get more customers from Google and AI search?" },
      },
    },
    { label: "Our Work", href: "/portfolio" },
    { label: "About", href: "/about" },
  ];
}

export function applyCta(home = "/"): NavLink {
  return { label: "Apply for Partnership", href: applyHref(home) };
}

export function footerGroups(home = "/"): { title: string; links: NavLink[] }[] {
  const caps: NavLink[] = [
    { label: "Website development", href: "/services/web-development" },
    { label: "SEO and customer acquisition", href: "/services/seo" },
    { label: "Creative and social media", href: "/services#digital-advertising" },
    { label: "Software and applications", href: "/services/app-development" },
    { label: "AI and automation", href: home === "/" ? "/services" : a(home, "cap-ai") },
    { label: "Business intelligence and reporting", href: "/reporting" },
  ];
  return [
    { title: "Partnerships", links: [
      { label: "Start your business", href: startHref(home) },
      { label: "Grow your business", href: growHref(home) },
      { label: "How it works", href: "/how-it-works" },
      { label: "Partnership model and pricing", href: "/pricing" },
      { label: "Our Approach", href: "/our-approach" },
      { label: "Questions and answers", href: a(home, "faq") },
    ] },
    { title: "Capabilities", links: caps },
    { title: "Company", links: [
      { label: "Company story", href: "/about" },
      { label: "Founder and team", href: "/about#team-heading" },
      { label: "Our work", href: "/portfolio" },
      { label: "Guides", href: "/guides" },
      { label: "Comparisons", href: "/compare" },
      { label: "Videos", href: "/videos" },
      { label: "Free tools", href: "/tools" },
      { label: "Contact", href: "/contact" },
      { label: "Research and insights", href: "/blog" },
    ] },
  ];
}

/* Back-compat for any import of the V3 names. */
export const globalNav = mainNav();
export const globalCta = applyCta();
