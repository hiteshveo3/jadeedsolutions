/**
 * Where the 400 Jadeed illustrations appear (owner, 19 Dec 2026: "sare 400 use kro").
 * An item is an illustration name (label made from the name) or [name, label].
 * Labels on terms and benefits repeat only what the site already states (lib/partnership.ts,
 * the contact page, the services copy); nothing here adds a new promise.
 * Coverage check: node scripts/check-art-coverage.mjs
 */
export type ArtItem = string | [string, string];
export type ArtSet = { id: string; kicker?: string; title: string; lead?: string; items: ArtItem[] };

export const industriesArt: ArtSet = {
  id: "trades",
  kicker: "Every kind of local business",
  title: "One system, whatever the trade.",
  lead: "Get found, win the enquiry, book the job. The work changes from trade to trade; the system behind it does not.",
  items: [
    "plumbing", "cleaning", "removals", "electrician", "roofing", "heating", "landscaping", "pest-control", "locksmith", "builders",
    "furniture", "kitchens", "joinery", "wardrobes", "curtains", "blinds", "flooring", "carpets", "interiors", "bathrooms",
    "loft-conversions", "extensions", "painting", "plastering", "fencing", ["windows-doors", "Windows and doors"], "storage", ["man-and-van", "Man and van"], "skip-hire", "beauty",
    "hair-salon", "barber", "clinic", "dentist", "physio", "solicitor", "accountant", "restaurant", "estate-agent", "car-garage",
  ],
};

export const jobJourneyArt: ArtSet = {
  id: "job-journey",
  kicker: "The life of a job",
  title: "From first enquiry to repeat customer.",
  lead: "Every job goes through these moments. The website, tracking and messages we build are there at each one.",
  items: [
    "enquiry-received", "phone-call", "site-visit", "quote-sent", "quote-accepted", "booking-confirmed", "deposit-paid", "job-scheduled", ["job-in-progress", "Job in progress"], "job-complete",
    "invoice-sent", "payment-received", "review-requested", "review-received", "repeat-customer", "referral",
  ],
};

export const partnershipYearArt: ArtSet = {
  id: "partnership-year",
  kicker: "Your year with us",
  title: "The partnership, start to finish.",
  items: [["handshake", "Agree the terms"], "kickoff-call", "twelve-month-plan", "monthly-report", "handover"],
};

/** Each label restates a published term (lib/partnership.ts, services and how-it-works copy). */
export const termsArt: ArtSet = {
  id: "terms",
  kicker: "In short",
  title: "What the terms mean for you.",
  items: [
    ["zero-upfront", "No upfront fee"],
    ["pay-on-results", "Paid from collected revenue"],
    ["five-percent-model", "5% for larger businesses"],
    ["twelve-month-term", "12-month initial term"],
    ["clear-contract", "Terms agreed in writing"],
    ["no-hidden-fees", "Third-party costs agreed first"],
    ["monthly-statement", "Monthly statement"],
    ["transparent-invoice", "Invoices you can check"],
    ["clear-tracking", "Enquiries recorded openly"],
    ["own-your-website", "Domain in your name"],
    ["own-your-leads", "Your customers stay yours"],
    ["free-audit", "Written assessment first"],
    ["local-focus", "Built for local services"],
    ["mobile-ready", "Mobile-first websites"],
    ["fast-loading", "Fast-loading pages"],
    ["google-ready", "Google profile set up"],
    ["whatsapp-friendly", "One-tap call or WhatsApp"],
    ["human-support", "A real person on WhatsApp"],
    ["uk-support", "Support for UK businesses"],
    ["question-mark", "Questions before you sign"],
  ],
};

export const serviceArt: Record<string, ArtSet[]> = {
  seo: [
    {
      id: "seo-parts",
      kicker: "Where the work happens",
      title: "The parts of local SEO.",
      items: ["seo", "local-seo", "google-business-profile", ["location", "Service areas"], ["clock", "Opening hours"], "content-writing", "blog-posts", "review-collection", "speed-optimisation", "reporting"],
    },
  ],
  "web-development": [
    {
      id: "web-parts",
      kicker: "Built to win enquiries",
      title: "The pieces of a website that brings work.",
      items: ["website-design", "website-rebuild", "landing-page", "quote-form", "online-booking", "whatsapp-chat", "branding", "logo-design", "photography", "web-hosting", "maintenance"],
    },
    {
      id: "web-craft",
      kicker: "Under the bonnet",
      title: "What goes into a well-built website.",
      items: [
        "responsive-design", "page-layout", "wireframe", "design-system", "colour-palette", "typography", "font-library", "image-library", "accessibility", "mobile-navigation",
        "website-search", "domain-name", ["dns-routing", "DNS routing"], ["ssl-certificate", "SSL certificate"], "site-backup", "website-migration", "cloud-storage", "database", ["api-integration", "API integration"], "code-editor",
        "version-control", "bug-fix", "testing", "website-launch", "uptime",
      ],
    },
  ],
  "app-development": [
    {
      id: "app-parts",
      kicker: "Software for your operation",
      title: "Apps that run the busy work.",
      items: [["crm", "CRM"], "automation", ["ai-assistant", "AI assistant"]],
    },
    {
      id: "app-ai",
      kicker: "AI inside your systems",
      title: "Where AI can help, with a person in charge.",
      items: [
        ["ai-chip", "AI model"], "chat-assistant", "knowledge-base", "document-extraction", "voice-assistant", "image-recognition", "smart-search", "workflow-automation", "connected-tools", "human-approval",
        "draft-response", "response-review", "smart-routing", "data-sync", "task-queue", "training-data", "model-settings", "text-summary", "sentiment-analysis", "recommendations",
        "speech-to-text", "transcription", "smart-scheduling", "automation-pause", "assistant-handover",
      ],
    },
    {
      id: "app-talk",
      kicker: "Staying in touch",
      title: "Every way a customer reaches you.",
      items: [
        "inbound-call", "outbound-call", "missed-call", "scheduled-call", "conference-call", "video-call", "voice-message", "live-chat", "message-thread", "group-chat",
        "email-open", "email-reply", "email-forward", "email-attachment", "email-scheduled", "newsletter", "inbox-zero", "notification", "notification-muted", "contact-card",
        "language", "translation", "customer-feedback", "headphones", "podcast",
        ["phone", "Click to call"], ["email", "Email enquiries"], ["speech-bubble", "In-app messages"], ["fast-reply", "Quick replies"],
      ],
    },
    {
      id: "app-commerce",
      kicker: "Selling and getting paid",
      title: "Shop, checkout and delivery, in one app.",
      items: [
        "online-store", "product-catalogue", "shopping-cart", "shopping-basket", "shopping-bag", "secure-checkout", "card-payment", "bank-transfer", "direct-debit", "recurring-payment",
        "order-confirmed", "dispatch", "delivery-tracking", "click-and-collect", "returns", "refund", "discount-tag", "gift-voucher", "loyalty-reward", "product-launch",
        "product-photography", "stock-management", "inventory-count", "stock-alert", "barcode-scan",
      ],
    },
  ],
  "digital-advertising": [
    {
      id: "ads-channels",
      kicker: "Channels",
      title: "Where the demand comes from.",
      items: ["google-ads", ["meta-ads", "Meta ads"], "social-media", "short-video", ["weekly-posts", "Regular posts"], ["weekly-video", "Regular video"], "email-marketing", "call-tracking", "lead-tracking", "analytics"],
    },
    {
      id: "ads-numbers",
      kicker: "Measured, not guessed",
      title: "The numbers worth watching.",
      items: [
        "performance-gauge", "conversion-funnel", "conversion-rate", "traffic-sources", "audience-insights", "visitor-growth", "revenue-growth", "profit-report", "cost-analysis", "return-on-investment",
        "campaign-attribution", "click-tracking", "heatmap", "session-recording", "split-testing", "goal-completed", "benchmark", "trend-report", "forecast", "cohort-analysis",
        "retention", "churn", "data-export", "custom-dashboard", "report-download",
      ],
    },
  ],
};

export const dashboardArt: ArtSet = {
  id: "dashboard",
  kicker: "The shared dashboard",
  title: "What the dashboard keeps track of.",
  items: [
    "lead", "new-lead", "qualified-lead", "lost-lead", "invoice", "invoice-paid", "invoice-overdue", "statement", "contract", "client",
    "calendar", "task", "note", "chat-message", "message-sent", "document", "upload", "download", "export", "filters",
    "chart-line", "chart-bar", "pie-chart", "bell", "warning", "success-check", "team-member", "settings", "empty-search", "empty-inbox",
    ["secure-data", "Private login"],
  ],
};

export const documentsArt: ArtSet = {
  id: "documents",
  kicker: "Paperwork",
  title: "The documents behind a partnership.",
  lead: "Every partnership starts in writing. These are the papers a business keeps, and the ones we share with you.",
  items: [
    "proposal", "agreement", "signature", "digital-signature", "terms-book", "privacy-policy", "checklist", "meeting-notes", "document-approved", "document-rejected",
    "document-version", "document-upload", "document-download", "document-share", "document-search", "document-locked", "file-folder", "archive", "attachment", ["pdf-document", "PDF document"],
    "spreadsheet", "presentation", "certificate", "licence", "identity-check",
  ],
};

export const londonArt: ArtSet = {
  id: "london",
  kicker: "London",
  title: "Street by street, home by home.",
  lead: "Good interiors go into every kind of London home, from mews houses to flat blocks.",
  items: [
    "terraced-house", "victorian-house", "townhouse", "mews", "flat-block", "front-door", "chimney-pots", "brick-wall", "garden-wall", "street-lamp",
    "high-street", "market-stall", "postbox", "park-bench", "umbrella", "red-bus", "black-cab", "tube-train", "canal-boat", ["thames-river", "River Thames"],
    "tower-bridge", "clock-tower", "city-skyline", "compass", ["map-pin-london", "Map pin"], ["territory-protection", "Your local area"],
  ],
};

export const officeArt: ArtSet = {
  id: "office",
  kicker: "Running the business",
  title: "Going independent means running all of this.",
  items: [
    "desk", "office-chair", "meeting-table", "name-badge", "stationery", "printer", "coffee", "teamwork", "recruitment",
    "onboarding", "training", "mentoring", "remote-working", "business-travel", "time-management", "focus", "break-time", "holiday", "work-life-balance",
    "office-network", "internet-connection", "power", "battery", "recycling",
  ],
};

export const growthArt: ArtSet = {
  id: "growth",
  kicker: "Growing it",
  title: "From a plan to a growing business.",
  items: [
    "business-plan", "new-business", "market-research", "competitor-analysis", "customer-persona", "strategy", "marketing-budget", "campaign-plan", "content-calendar", "social-scheduling",
    "lead-generation", "brand-awareness", "community", "customer-loyalty", "referral-program", "testimonial", "case-study", "milestone", "business-growth", "partnership-growth",
    "quality-assurance", "business-insurance", "award", "sustainable-growth", "global-reach",
  ],
};

/** Contact facts as published on the contact page. */
export const aboutArt: ArtSet = {
  id: "about-week",
  kicker: "A small team",
  title: "What a week of our work covers.",
  items: [
    ["laptop", "Websites"], ["smartphone", "Apps"], ["magnifier", "Search"], ["megaphone", "Ads"], ["pencil", "Writing"], ["camera", "Photos"], ["video-camera", "Video"], ["book", "Guides"], ["graduation-cap", "Courses"], ["lightbulb", "Ideas"],
    ["target", "Targets"], ["rocket", "Launches"], ["puzzle", "Connected systems"], ["key", "Logins in your name"], ["lock", "Private dashboards"], ["shield", "Security"], ["coin", "Revenue share"], ["tag", "Clear pricing"], ["star", "Reviews"], ["heart", "Repeat customers"],
    ["thumbs-up", "Approvals"], ["trophy", "Milestones"], ["gift", "Referrals"], ["dedicated-manager", "One small team"],
  ],
};
