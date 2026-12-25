import {
  SeoIcon,
  WebsiteIcon,
  AppIcon,
  SmartphoneIcon,
  MegaphoneIcon,
  TagIcon,
  ClockIcon,
  GlobeIcon,
  TrendingUpIcon,
  RocketIcon,
  CheckCircleIcon,
  HandshakeIcon,
  TargetIcon,
  type IconSvgElement,
} from "@/components/icons";

export type PriceRow = { label: string; value: string };
export type Step = { title: string; description: string };
export type Review = { quote: string; name: string; location: string; avatar: string };
export type WhyCard = { title: string; description: string };
export type ContentSection = { id: string; heading: string; paragraphs: string[] };
export type Highlight = { icon: IconSvgElement; label: string };

export type Service = {
  slug: string;
  icon: IconSvgElement;
  title: string;
  /** Visible H1 on the service page — buyer-language */
  h1: string;
  /** <title> / OG title without brand suffix */
  seoTitle: string;
  /** Meta description */
  seoDescription: string;
  tagline: string;
  summary: string;
  description: string;
  category: string;
  heroImage: string;
  priceLabel: string;
  highlights: Highlight[];
  rating: { score: string; count: string };
  trustBadges: string[];
  overview: { heading: string; paragraphs: string[] };
  stats: { value: string; label: string }[];
  included: string[];
  idealFor: string[];
  steps: Step[];
  cost: { paragraphs: string[]; rows: PriceRow[]; note: string };
  priceFactors: string[];
  keyTakeaways: string[];
  sections: ContentSection[];
  whyChoose: WhyCard[];
  reviews: Review[];
  atAGlance: PriceRow[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "seo",
    icon: SeoIcon,
    title: "Search Engine Optimization",
    h1: "SEO for local service businesses in the UK & USA",
    seoTitle: "SEO for Local Service Businesses (UK & USA)",
    seoDescription:
      "Local SEO for UK and US service businesses on Google Search and Maps. Request a separate quote or explore a Growth Partnership.",
    tagline: "Show up on Google. Get more bookings.",
    summary:
      "Local SEO for movers, cleaners, trades and clinics — more calls and booked jobs from Google.",
    description:
      "Get found by customers already searching for your service. We specialise in local SEO for UK & USA service businesses so you win the click — and the booking — before competitors do.",
    category: "Organic growth & local SEO",
    heroImage: "/placeholders/add-image.svg",
    priceLabel: "Individual quote or Growth Partnership",
    highlights: [
      { icon: TagIcon, label: "Separate SEO quotes" },
      { icon: HandshakeIcon, label: "Partnership available" },
      { icon: ClockIcon, label: "12-month initial term for partners" },
    ],
    rating: { score: "5.0", count: "on Clutch, 1 review" },
    trustBadges: ["Reviewed on Clutch", "Honest SEO", "Revenue-linked partnership"],
    overview: {
      heading: "SEO that turns search into customers",
      paragraphs: [
        "Most people looking for a local service start on Google. If you're not showing up, those customers call your competitors instead. We get you ranking for the terms people actually search — your Google listing, local map results, and website pages that turn clicks into calls and bookings.",
        "You can request Local SEO on its own or include it in an agreed Growth Partnership. We’ll review where you want to reach customers and what’s already in place.",
      ],
    },
    stats: [
      { value: "12 mo", label: "Initial partnership" },
      { value: "160.9K", label: "Impressions · Alpha (6 mo)" },
      { value: "630", label: "Clicks · Alpha (6 mo)" },
      { value: "By scope", label: "Individual SEO quote" },
    ],
    included: [
      "Full technical SEO audit and prioritised roadmap",
      "Keyword and competitor research tied to buying intent",
      "On-page optimisation of your key pages",
      "Google Business Profile setup and optimisation",
      "Local citations and directory consistency",
      "High-quality, search-optimised content",
      "Quality link building — no risky shortcuts",
      "Transparent monthly reporting and a call",
    ],
    idealFor: [
      "Local service businesses wanting more calls and bookings",
      "Tradespeople, clinics, salons and restaurants",
      "Multi-location businesses competing across areas",
      "Anyone tired of paying for every single click",
    ],
    steps: [
      {
        title: "Audit & discovery",
        description:
          "We analyse your site health, current rankings, competitors and Google Business Profile to find the biggest, fastest opportunities.",
      },
      {
        title: "Strategy & keywords",
        description:
          "We map a prioritised roadmap around the keywords your customers actually search — the ones with real buying intent.",
      },
      {
        title: "On-page & technical",
        description:
          "We fix technical issues, improve site speed, and optimise your most important pages so search engines and customers both love them.",
      },
      {
        title: "Content & authority",
        description:
          "We publish helpful content and build genuine local authority through citations and quality links that move rankings.",
      },
      {
        title: "Measure & scale",
        description:
          "We track calls, leads and rankings every month, double down on what's working, and compound your growth over time.",
      },
    ],
    cost: {
      paragraphs: [
        "For a separate SEO project, we quote based on the locations you want to reach, your existing site and the work needed. Wider coverage needs a separate review.",
        "For a Growth Partnership, we agree the rate in writing for an initial 12 months. The share applies to eligible payments collected for completed work we bring you.",
      ],
      rows: [
        { label: "Local SEO on its own", value: "Quoted by scope" },
        { label: "Small and new partners", value: "Up to 10% of eligible payments" },
        { label: "Selected larger partners", value: "5% of eligible payments" },
      ],
      note: "No upfront or fixed monthly fee for selected partners. Third-party costs are agreed in writing first.",
    },
    priceFactors: [
      "How competitive your industry and area are",
      "The current health and age of your website",
      "How many keywords and locations you target",
      "The amount of new content required each month",
      "The pace of authority and link building",
      "Whether you need local, national or both",
    ],
    keyTakeaways: [
      "Choose a separate Local SEO quote or apply for a Growth Partnership.",
      "Clients across the UK, US, Canada and UAE. Based in Narowal, Pakistan.",
      "Alpha Movers: 630 organic clicks and 160,903 impressions in six months, from Google Search Console.",
      "Public reviews from cleaning and removals clients on Google, Trustpilot and Clutch.",
    ],
    sections: [
      {
        id: "local-seo",
        heading: "Local SEO & Google Business Profile",
        paragraphs: [
          "For local services, showing up on Google Maps and in local search is often the difference between a busy diary and a quiet one. We optimise your Google listing, keep your business details consistent online, and build the pages that help you appear when nearby customers search.",
        ],
      },
      {
        id: "content",
        heading: "Content that ranks and converts",
        paragraphs: [
          "Ranking is only half the job — the page also has to turn visitors into enquiries. We create clear, genuinely useful content that answers your customers' questions, targets the right keywords, and guides people toward calling or booking, so your traffic actually pays off.",
        ],
      },
      {
        id: "technical",
        heading: "Technical SEO & site speed",
        paragraphs: [
          "A slow or broken site quietly kills rankings and conversions. We fix crawl issues, improve Core Web Vitals, tidy up your site structure and make sure everything works beautifully on mobile, giving your content the strongest possible foundation to rank.",
        ],
      },
      {
        id: "reporting",
        heading: "Transparent, jargon-free reporting",
        paragraphs: [
          "Every month you get a clear report and a call that shows exactly what we did, how your rankings and traffic moved, and — most importantly — how many calls and leads it drove. No smoke, no mirrors, no confusing dashboards.",
        ],
      },
    ],
    whyChoose: [
      {
        title: "Local specialists",
        description:
          "We focus on local, service-based businesses, so we know exactly what ranks in your world.",
      },
      {
        title: "Honest SEO",
        description:
          "No risky shortcuts — sustainable work that keeps you safe from Google penalties.",
      },
      {
        title: "Revenue-focused",
        description:
          "We optimise for calls, bookings and revenue, not rankings that don't pay the bills.",
      },
      {
        title: "Clear reporting",
        description:
          "Honest monthly reports and a real conversation about what's working and what's next.",
      },
      {
        title: "Fast foundations",
        description:
          "Technical fixes and quick wins early so you feel momentum in the first few months.",
      },
      {
        title: "Partnership reviews",
        description:
          "A 12-month term with a review every quarter, so the work has time to compound.",
      },
    ],
    reviews: [],
    atAGlance: [
      { label: "SEO on its own", value: "Quoted by scope" },
      { label: "Partner share", value: "Up to 10% · 5% for selected larger partners" },
      { label: "Initial partnership term", value: "12 months" },
      { label: "Public reviews", value: "Trustpilot · Clutch" },
      { label: "Focus", value: "Local service SEO" },
    ],
    faqs: [
      {
        question: "How long until I see SEO results?",
        answer:
          "Most clients see meaningful movement within 3–4 months, with compounding gains from month six onward. Technical fixes can help faster, while authority building takes longer to pay off. That is one reason the partnership runs for 12 months.",
      },
      {
        question: "Do you guarantee #1 rankings?",
        answer:
          "No reputable agency can guarantee exact positions — anyone who does is a red flag. We guarantee honest work, full transparency, and measurable improvements in traffic, calls and conversions.",
      },
      {
        question: "Can I buy SEO on its own?",
        answer: "Yes. Choose Individual services and then Local SEO when you apply. We’ll check which areas you want to reach before quoting.",
      },
    ],
  },
  {
    slug: "web-development",
    icon: WebsiteIcon,
    title: "Web Development",
    h1: "Business websites for local service companies",
    seoTitle: "Websites for local service businesses",
    seoDescription:
      "Fast, mobile-first websites built to turn visits into quotes and bookings. Request a website on its own or as part of a Growth Partnership.",
    tagline: "Websites that get the phone ringing.",
    summary:
      "Fast websites for local service businesses — built to turn visitors into quotes and bookings.",
    description:
      "A clean, fast website that makes it easy for UK & USA customers to request a quote or book. Built for local service businesses — not bloated corporate templates.",
    category: "Business websites & web apps",
    heroImage: "/placeholders/add-image.svg",
    priceLabel: "Individual quote or Growth Partnership",
    highlights: [
      { icon: TagIcon, label: "No upfront fee for partners" },
      { icon: RocketIcon, label: "SEO-ready" },
      { icon: CheckCircleIcon, label: "Fully managed build" },
    ],
    rating: { score: "5.0", count: "on Clutch, 1 review" },
    trustBadges: ["Reviewed on Clutch", "Mobile-first", "Fast by default"],
    overview: {
      heading: "Websites that win you customers",
      paragraphs: [
        "A slow or confusing site sends customers to a competitor. We build fast, mobile-first websites with clear services, trust signals and quote buttons — so visitors know what you do and how to book in seconds.",
        "Choose a new website or a redesign as its own project. If you also want ongoing marketing and tracking, you can apply for a Growth Partnership. Your domain stays in your name.",
      ],
    },
    stats: [
      { value: "By scope", label: "Individual website quote" },
      { value: "UK · US · UAE", label: "Markets we work in" },
      { value: "2–10 days", label: "Typical timeline" },
      { value: "100%", label: "Mobile-friendly" },
    ],
    included: [
      "Content written for every page from your own brief",
      "AI-made images in your brand style, no photo shoot needed",
      "A design drawn from detailed answers about your taste",
      "SEO-first structure, metadata, schema and sitemap",
      "Fast, modern build, fully responsive on every device",
      "Contact form, click-to-call and WhatsApp buttons",
      "Analytics and tracking setup",
      "Standard site: up to 50 pages covering every main service and area",
    ],
    idealFor: [
      "New businesses needing a professional first website",
      "Established businesses with an outdated, slow site",
      "Local service providers wanting more enquiries",
      "Anyone who wants a site that's easy to update",
    ],
    steps: [{ title: "Brief", description: "We learn your services, areas and customers." }, { title: "Build", description: "Design, content, SEO and tracking built together." }, { title: "Launch and improve", description: "Live on your own domain, then improved from real enquiry data." }],
    cost: {
      paragraphs: [
        "A standalone website quote depends on the pages, content, features and integrations you need. We agree the work, revisions, price and delivery schedule in writing before we start.",
        "A Growth Partnership has a separate agreement with an initial 12-month term. The share applies to eligible payments collected for completed work we bring you.",
      ],
      rows: [
        { label: "New website or redesign", value: "Quoted by scope" },
        { label: "Online store or custom features", value: "Custom quote" },
        { label: "Care and maintenance", value: "Optional, agreed separately" },
        { label: "Small and new partners", value: "Up to 10% of eligible payments" },
        { label: "Selected larger partners", value: "5% of eligible payments" },
      ],
      note: "You pay the provider directly for your domain and hosting. We agree third-party costs with you first.",
    },
    priceFactors: [
      "The number of pages and their complexity",
      "Whether you need e-commerce or bookings",
      "Custom features and third-party integrations",
      "Whether content and images are provided or created",
      "Ongoing maintenance and support needs",
      "Copywriting and photography requirements",
    ],
    keyTakeaways: [
      "Available as an individual website project or part of an agreed Growth Partnership.",
      "Every build is fast, mobile-first and SEO-ready.",
      "Services, blog and contact features are included as standard.",
      "Bigger or custom builds get a clear, fixed quote up front.",
    ],
    sections: [
      {
        id: "performance",
        heading: "Built for speed and Core Web Vitals",
        paragraphs: [
          "A slow website loses customers and rankings. We build on modern frameworks and optimise every image, script and page so your site loads in a blink — keeping visitors engaged and search engines happy from the very first visit.",
        ],
      },
      {
        id: "conversion",
        heading: "Designed to convert, not just look pretty",
        paragraphs: [
          "A beautiful site that doesn't generate enquiries is just an expensive brochure. We design around clear calls to action, trust signals and easy contact options, so more of your visitors actually pick up the phone or fill in the form.",
        ],
      },
      {
        id: "seo-ready",
        heading: "SEO-ready from day one",
        paragraphs: [
          "Every site we build ships with clean structure, proper metadata, fast load times and a mobile-first layout — the exact foundations SEO needs. Add our SEO service and you've got a website that's genuinely built to be found.",
        ],
      },
      {
        id: "easy-updates",
        heading: "Easy to update and grow",
        paragraphs: [
          "Your business will change, and your website should keep up. We structure sites so content is easy to update, and we're always here to add pages, features or a full online store as you grow.",
        ],
      },
    ],
    whyChoose: [
      {
        title: "Honest pricing",
        description:
          "We’ll confirm your project quote or partnership terms in writing before work starts.",
      },
      {
        title: "Fast & modern",
        description:
          "Built on modern tech for speed, security and top PageSpeed scores out of the box.",
      },
      {
        title: "Conversion-first",
        description:
          "Every page is designed to turn visitors into calls, messages and bookings.",
      },
      {
        title: "SEO-ready",
        description:
          "Clean, search-friendly foundations so you're ready to rank from launch day.",
      },
      {
        title: "Fully managed",
        description:
          "We handle design, build, content structure and launch — you just approve it.",
      },
      {
        title: "Room to grow",
        description:
          "Start simple and add features, pages or e-commerce whenever you're ready.",
      },
    ],
    reviews: [],
    atAGlance: [
      { label: "Model", value: "Individual quote or Growth Partnership" },
      { label: "Timeline", value: "2–3 days (landing page), 7–10 days (website)" },
      { label: "Includes", value: "Content, AI images, SEO setup" },
      { label: "Public reviews", value: "Trustpilot · Clutch" },
      { label: "Support", value: "Optional plans" },
    ],
    faqs: [
      {
        question: "Can you migrate my old site without losing rankings?",
        answer:
          "Yes. We map every old URL to its new home with permanent redirects, carry over content and metadata that ranks, and watch Search Console closely for the first weeks after launch.",
      },
      {
        question: "Can I buy a website on its own?",
        answer: "Yes. Choose Individual services and then Website when you apply. We’ll quote for your project based on its scope. You keep your domain in your own name.",
      },
      {
        question: "Can you redesign my existing website?",
        answer:
          "Absolutely. We can rebuild your site for speed and conversions, refresh your branding, and migrate your content without losing your existing SEO value.",
      },
      {
        question: "Will I be able to edit the site myself?",
        answer:
          "We structure sites to be easy to update and we'll walk you through how everything works. If you'd rather not touch it, our optional maintenance plans mean we handle changes for you.",
      },
    ],
  },
  {
    slug: "app-development",
    icon: AppIcon,
    title: "App Development",
    h1: "Mobile apps for local service businesses",
    seoTitle: "Mobile Apps for Local Service Businesses",
    seoDescription:
      "iOS & Android apps for booking, quotes and customer management — built for movers, cleaners and other local service companies.",
    tagline: "Apps for bookings and repeat business.",
    summary:
      "Custom iOS and Android apps for local services — quotes, scheduling and customer management.",
    description:
      "Give your customers a simple way to book and manage jobs on their phone. We build iOS & Android apps tailored to local service workflows — quotes, scheduling and repeat business.",
    category: "iOS & Android apps",
    heroImage: "/placeholders/add-image.svg",
    priceLabel: "Custom quote",
    highlights: [
      { icon: SmartphoneIcon, label: "iOS & Android" },
      { icon: RocketIcon, label: "Store launch included" },
      { icon: TagIcon, label: "Custom quote" },
    ],
    rating: { score: "5.0", count: "on Clutch, 1 review" },
    trustBadges: ["Reviewed on Clutch", "Native quality", "Scalable backend"],
    overview: {
      heading: "Mobile apps that grow your business",
      paragraphs: [
        "An app puts your business in your customers' pockets — repeat bookings, job updates and a direct line no website alone can match. We design and build iOS and Android apps for local service workflows.",
        "Every app is quoted individually after a short discovery call. You get a fixed proposal before any work starts — strategy, design, build and App Store launch included.",
      ],
    },
    stats: [
      { value: "Custom", label: "Quoted per app" },
      { value: "iOS + Android", label: "Both platforms" },
      { value: "UK · US · UAE", label: "Markets we work in" },
      { value: "MVP-first", label: "Launch lean" },
    ],
    included: [
      "Product strategy and MVP scoping",
      "UI/UX design and interactive prototypes",
      "iOS development (iPhone & iPad)",
      "Android development",
      "Cross-platform builds where it makes sense",
      "Backend, APIs and secure data storage",
      "App Store & Google Play submission",
      "Analytics, crash reporting and growth tooling",
    ],
    idealFor: [
      "Businesses wanting repeat bookings and loyalty",
      "Startups launching a new product or idea",
      "Service businesses adding a customer app",
      "Companies replacing clunky manual processes",
    ],
    steps: [
      {
        title: "Product strategy",
        description:
          "We define the core problem, the essential first version (MVP), key user flows and the metrics that mean success.",
      },
      {
        title: "Design & prototype",
        description:
          "We create an intuitive interface and an interactive prototype so you can feel the app before we build a line of code.",
      },
      {
        title: "Develop & test",
        description:
          "We build in agile sprints with continuous testing and regular demos, so you see progress and steer the direction throughout.",
      },
      {
        title: "Launch & iterate",
        description:
          "We submit to the App Store and Google Play, support the launch, then use real data to improve and add features.",
      },
    ],
    cost: {
      paragraphs: [
        "App projects vary enormously in scope, so we quote each one individually rather than pretending one price fits all. After a short discovery conversation, you'll get a clear, fixed proposal with no surprises.",
        "As a rough guide, here's how app engagements are typically structured. We can start lean with a focused MVP and expand from there once it's proving its value.",
      ],
      rows: [
        { label: "Discovery & product strategy", value: "Custom quote" },
        { label: "MVP (single platform)", value: "Custom quote" },
        { label: "Full iOS + Android app", value: "Custom quote" },
        { label: "Backend & API development", value: "Custom quote" },
        { label: "Ongoing support & features", value: "Optional retainer" },
      ],
      note: "Every app is quoted individually with a clear, fixed proposal before any work starts.",
    },
    priceFactors: [
      "The number and complexity of features",
      "Whether you need iOS, Android or both",
      "Backend, integrations and third-party services",
      "The depth of custom design and animation",
      "Ongoing maintenance and feature roadmap",
      "Timeline and launch requirements",
    ],
    keyTakeaways: [
      "We handle strategy, design, build and store launch end to end.",
      "Apps are built for both iOS and Android to native quality.",
      "Every project is quoted individually with a fixed proposal.",
      "Start lean with an MVP, then grow with real user data.",
    ],
    sections: [
      {
        id: "design",
        heading: "Design people actually enjoy using",
        paragraphs: [
          "An app lives or dies by its experience. We obsess over intuitive navigation, fast interactions and clean, on-brand design, so your users get value in seconds and keep coming back — which is exactly what drives ratings, retention and word of mouth.",
        ],
      },
      {
        id: "platforms",
        heading: "iOS, Android or both",
        paragraphs: [
          "We'll recommend the right approach for your goals and budget. Cross-platform builds are perfect for speed and value, while fully native development shines for performance-critical apps — either way you reach your customers wherever they are.",
        ],
      },
      {
        id: "backend",
        heading: "Solid, scalable foundations",
        paragraphs: [
          "Behind every great app is a reliable backend. We build secure APIs and data storage that handle growth gracefully, integrate with the tools you already use, and keep your users' information safe.",
        ],
      },
      {
        id: "post-launch",
        heading: "Support beyond launch",
        paragraphs: [
          "Launching is the start, not the finish. We monitor performance, fix issues fast, and use real usage data to prioritise the features that will grow your business — with flexible retainers to keep your app improving.",
        ],
      },
    ],
    whyChoose: [
      {
        title: "End-to-end team",
        description:
          "Strategy, design, development and launch handled under one roof — no juggling vendors.",
      },
      {
        title: "Native quality",
        description:
          "Fast, polished apps that feel right at home on both iOS and Android.",
      },
      {
        title: "Start lean",
        description:
          "We help you launch a focused MVP first, then grow based on real user data.",
      },
      {
        title: "Scalable build",
        description:
          "Clean architecture and solid backends that grow with your user base.",
      },
      {
        title: "Clear proposals",
        description:
          "A fixed, transparent quote before we begin — you're always in control.",
      },
      {
        title: "Long-term partner",
        description:
          "Ongoing support and iteration to keep your app relevant and improving.",
      },
    ],
    reviews: [],
    atAGlance: [
      { label: "Pricing", value: "Custom quote" },
      { label: "Platforms", value: "iOS & Android" },
      { label: "Timeline", value: "From 6–12 weeks" },
      { label: "Public reviews", value: "Trustpilot · Clutch" },
      { label: "Support", value: "Optional retainer" },
    ],
    faqs: [
      {
        question: "Native or cross-platform — which is right for me?",
        answer:
          "It depends on your goals. Cross-platform (React Native) is great for speed and budget while still feeling native; fully native is ideal for performance-critical apps. We'll advise honestly based on your needs during discovery.",
      },
      {
        question: "How much does an app cost?",
        answer:
          "Because scope varies so much, every app is quoted individually. After a short discovery conversation we give you a clear, fixed proposal — and you can start lean with an MVP to keep costs down.",
      },
      {
        question: "Do you help after launch?",
        answer:
          "Yes. We offer maintenance, feature development and growth retainers to keep your app stable, up to date and improving over time.",
      },
    ],
  },
  {
    slug: "digital-advertising",
    icon: MegaphoneIcon,
    title: "Digital Advertising",
    h1: "Google Ads for local service businesses",
    seoTitle: "Google Ads for local service businesses",
    seoDescription:
      "Google and Meta ads for local service businesses. Get a separate management quote or agree campaign management as part of a Growth Partnership.",
    tagline: "Google Ads that book jobs, not waste budget.",
    summary:
      "Paid search and social for local services — tracked to calls, quotes and booked jobs.",
    description:
      "Reach customers the moment they search for your service. We run Google Ads and paid campaigns for UK & USA local businesses with tight tracking so you see cost per booking — not vanity clicks.",
    category: "Google Ads & paid social",
    heroImage: "/placeholders/add-image.svg",
    priceLabel: "Custom quote",
    highlights: [
      { icon: TargetIcon, label: "ROI-focused" },
      { icon: TrendingUpIcon, label: "Google & Meta" },
      { icon: TagIcon, label: "Custom quote" },
    ],
    rating: { score: "5.0", count: "on Clutch, 1 review" },
    trustBadges: ["Reviewed on Clutch", "Google Ads", "Meta Ads"],
    overview: {
      heading: "Paid ads that pay for themselves",
      paragraphs: [
        "When you need customers now, paid ads are the fastest lever. We build focused Google and Meta campaigns around your service area — with call tracking and landing pages that convert, so you see cost per booking, not vanity clicks.",
        "You pay Google or Meta directly for ad spend. We quote separately for standalone management or include it in a Growth Partnership where agreed.",
      ],
    },
    stats: [
      { value: "0%", label: "Markup on ad spend" },
      { value: "UK · US · UAE", label: "Markets we work in" },
      { value: "24–48h", label: "To go live" },
      { value: "Daily", label: "Optimisation" },
    ],
    included: [
      "Account audit and opportunity review",
      "Google Ads (Search, Maps, Performance Max)",
      "Meta & Instagram advertising",
      "Precise audience and location targeting",
      "Ad creative and conversion-focused copy",
      "Landing page and conversion rate advice",
      "Full conversion tracking and attribution",
      "Ongoing optimisation and clear reporting",
    ],
    idealFor: [
      "Businesses that need leads and calls quickly",
      "Local services with a defined area to target",
      "Companies wasting money on unmanaged ads",
      "Anyone launching a new offer or location",
    ],
    steps: [
      {
        title: "Audit & goals",
        description:
          "We review your goals, tracking and any existing ad spend to spot quick wins and set clear, measurable targets.",
      },
      {
        title: "Strategy & setup",
        description:
          "We choose the right channels, build tightly targeted campaigns and set up airtight conversion tracking.",
      },
      {
        title: "Launch & optimise",
        description:
          "We go live and optimise daily — refining targeting, bids, creative and copy toward your target cost per lead.",
      },
      {
        title: "Scale & report",
        description:
          "Winning campaigns get more budget while we test new angles, backed by clear reporting on leads and ROAS.",
      },
    ],
    cost: {
      paragraphs: [
        "Your ad budget goes straight to Google or Meta. Campaign management is part of the Growth Partnership where agreed, and you fund the spend.",
        "For standalone ad work, we quote management based on channels and complexity. We'll recommend a sensible starting budget so campaigns have enough data to perform.",
      ],
      rows: [
        { label: "Growth Partnership", value: "Management included where agreed" },
        { label: "Standalone Google Ads management", value: "Custom quote" },
        { label: "Standalone Meta / Instagram management", value: "Custom quote" },
        { label: "Landing page build (add-on to ad management)", value: "From £100" },
        { label: "Ad budget (to platforms)", value: "You set, we advise" },
      ],
      note: "Your campaign management quote excludes ad spend. You pay the platform directly.",
    },
    priceFactors: [
      "The channels you advertise on",
      "Your monthly ad budget and target volume",
      "How competitive your industry is",
      "The number of campaigns and locations",
      "Creative and landing page requirements",
      "How aggressively you want to scale",
    ],
    keyTakeaways: [
      "Google and Meta campaigns focused on booked jobs and ROI.",
      "You pay the platform directly. We quote management separately or include it in your partnership agreement.",
      "Clear reporting on calls, cost per lead and return on spend.",
    ],
    sections: [
      {
        id: "targeting",
        heading: "Reach ready-to-buy customers",
        paragraphs: [
          "The magic of paid search is intent — people are literally telling Google they want what you offer. We build tightly targeted campaigns around those high-intent searches and your service area, so your budget is spent on people who are genuinely likely to become customers.",
        ],
      },
      {
        id: "creative",
        heading: "Creative and copy that convert",
        paragraphs: [
          "A click is worthless if the ad and landing page don't convert. We write compelling ad copy, design scroll-stopping social creative, and make sure the page they land on is built to turn that click into a call or enquiry.",
        ],
      },
      {
        id: "tracking",
        heading: "Watertight conversion tracking",
        paragraphs: [
          "You can't improve what you can't measure. We set up proper conversion tracking so every call, form and message is attributed correctly, letting us optimise toward real results rather than guesswork.",
        ],
      },
      {
        id: "optimisation",
        heading: "Daily optimisation, honest reporting",
        paragraphs: [
          "Ad accounts need constant attention. We refine targeting, bids, budgets and creative continuously, cutting waste and doubling down on winners — then report clearly on the leads and return your spend is generating.",
        ],
      },
    ],
    whyChoose: [
      {
        title: "ROI-obsessed",
        description:
          "We optimise for cost per lead and return on ad spend, never vanity clicks.",
      },
      {
        title: "Transparent spend",
        description:
          "Your budget goes straight to the platforms — no markup, no hidden fees.",
      },
      {
        title: "Fast to launch",
        description:
          "We can have well-structured campaigns live within 24–48 hours.",
      },
      {
        title: "Full funnel",
        description:
          "From the ad to the landing page, we optimise the whole journey to convert.",
      },
      {
        title: "Proper tracking",
        description:
          "Airtight conversion tracking so every lead is measured and attributed.",
      },
      {
        title: "Clear reporting",
        description:
          "Straightforward reports tying your spend to real enquiries and revenue.",
      },
    ],
    reviews: [],
    atAGlance: [
      { label: "Management", value: "Separate quote or agreed partnership" },
      { label: "Channels", value: "Google & Meta" },
      { label: "Go live", value: "24–48 hours" },
      { label: "Public reviews", value: "Trustpilot · Clutch" },
      { label: "Focus", value: "Cost per lead & ROAS" },
    ],
    faqs: [
      {
        question: "Can ads be part of the partnership?",
        answer:
          "Yes. On the Growth Partnership we manage ads as part of the work — you fund the ad spend directly with Google or Meta, and management is included in the performance fee.",
      },
      {
        question: "What ad budget do I need?",
        answer:
          "It varies by industry and area, but we'll recommend a sensible starting budget that gives campaigns enough data to perform. You keep full control of your spend, which goes directly to Google or Meta.",
      },
      {
        question: "How do you measure success?",
        answer:
          "We focus on the metrics tied to revenue — cost per lead, cost per acquisition and return on ad spend — not vanity metrics like impressions or clicks alone.",
      },
      {
        question: "Is there a separate management fee?",
        answer:
          "We quote separately for standalone campaign management. A Growth Partnership may include it where agreed. You pay Google or Meta directly for ad spend in either case.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
