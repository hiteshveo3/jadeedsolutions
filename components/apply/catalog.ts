import { validIndustry, type Data, type Errors, type Need } from "./application";

export const services = {
  partnership: { name: "Growth Partnership", art: "20-partnership", body: "We run your website and marketing for a share of the work we bring you.", price: "Share of eligible payments" },
  package: { name: "Individual services", art: "39-design-tools", body: "Choose a website, SEO or an ad campaign as a separate project.", price: "From US$600, depending on scope" },
  software: { name: "Software only", art: "07-software-dashboard", body: "A fixed-price build for an app, booking system or tool for your team.", price: "Fixed quote for the build" },
};

type Prompt = [question: string, guidance: string];
type ScopeAnswer = Pick<Data, "package" | "scope" | "detail">;

export type ApplicationPackage = {
  key: string;
  need: "package" | "software";
  name: string;
  description: string;
  art: string;
  price: string;
  scope: Prompt;
  choices: string[];
  brief: Prompt;
  placeholder: string;
  example: string;
  quote: string;
  note: string;
};

// Separate services follow the /services FAQ and the Google/Meta management
// options in lib/services.ts. The starting price applies to the range as a
// whole. There is no published per-option fee or subscription for these cards.
export const packages: ApplicationPackage[] = [
  {
    key: "seo", need: "package", name: "Local SEO",
    description: "Get found on Google Search and Maps.",
    art: "/illustrations/guided/project-seo.svg", price: "Quoted by scope",
    scope: ["Where should people find you?", "Choose the area you want to reach through search."],
    choices: ["My service area", "More towns", "Wider search", "Help me decide"],
    brief: ["What should people find?", "Name one service or product you’d like to be known for."],
    placeholder: "For example, emergency dental appointments.",
    example: "A local dental clinic could improve its Maps listing and pages for emergency appointments.",
    quote: "We’ll check your target locations, current search presence and the pages you need.",
    note: "Wider coverage needs a separate review. Search rankings can’t be guaranteed.",
  },
  {
    key: "website", need: "package", name: "Website",
    description: "Turn visits into enquiries or sales.",
    art: "/illustrations/guided/project-website.svg", price: "Quoted by scope",
    scope: ["What should your site do first?", "Choose the main thing a visitor should be able to do."],
    choices: ["Collect enquiries", "Take bookings", "Sell products", "Explain my services"],
    brief: ["What does the site need?", "Describe one page or feature that matters to your customers."],
    placeholder: "For example, a menu with a quote form for weddings.",
    example: "A catering site could show menus and let couples request a wedding quote.",
    quote: "We’ll agree the pages, content, booking or payment features and any tools to connect.",
    note: "Domain and hosting costs are separate. You keep the domain in your name.",
  },
  {
    key: "ads", need: "package", name: "Google Ads",
    description: "Reach people searching for your service.",
    art: "/illustrations/guided/project-ads.svg", price: "Management quote",
    scope: ["What should a search ad lead to?", "Choose your main goal. You pay Google directly for ads."],
    choices: ["Calls", "Quote requests", "Bookings", "Purchases"],
    brief: ["What should the ad promote?", "Give us one offer or service to focus on in Google Search."],
    placeholder: "For example, garden makeovers for homeowners.",
    example: "A landscaper could run search ads for garden makeovers and track requests for quotes.",
    quote: "Management depends on the campaigns, locations, landing pages and tracking you need.",
    note: "You pay Google directly for ad spend. The management quote is separate.",
  },
  {
    key: "social-ads", need: "package", name: "Meta Ads",
    description: "Reach buyers on Facebook or Instagram.",
    art: "/illustrations/guided/project-social-ads.svg", price: "Management quote",
    scope: ["What should people do next?", "Choose an action on Facebook or Instagram. You pay Meta directly for ads."],
    choices: ["Message us", "Submit a lead form", "Visit our site", "Buy a product"],
    brief: ["What would you show people?", "Tell us about your offer and any photos or videos you already have."],
    placeholder: "For example, bouquet photos for an Instagram campaign.",
    example: "A florist could use product photos in Instagram ads that invite customers to send a message.",
    quote: "We’ll check the audience, campaigns and any images or videos you need us to create.",
    note: "You pay Meta directly for ad spend. The management quote is separate.",
  },
  {
    key: "app", need: "software", name: "Mobile app",
    description: "Put a daily task on a phone.",
    art: "/illustrations/guided/project-app.svg", price: "Fixed build quote",
    scope: ["Who will use the app most?", "Choose the people the first version should serve."],
    choices: ["Customers", "Staff", "Both"],
    brief: ["What should the app do first?", "Describe the first task someone should be able to finish."],
    placeholder: "For example, request a repair and track a visit.",
    example: "Customers could request repairs and check when a technician will arrive.",
    quote: "We’ll confirm the features, phone platforms and connections to existing tools before quoting.",
    note: "The quote covers the agreed build. Ongoing support is agreed separately.",
  },
  {
    key: "booking", need: "software", name: "Booking system",
    description: "Manage reservations in one place.",
    art: "/illustrations/guided/project-booking.svg", price: "Fixed build quote",
    scope: ["What will people book?", "Choose the closest match for a typical booking."],
    choices: ["Appointments", "Classes", "Equipment", "Other"],
    brief: ["How should a booking work?", "Describe a rule, such as a class limit, a deposit or a calendar check."],
    placeholder: "For example, limit each yoga class to 12 people.",
    example: "A yoga studio could reserve a place in a class and close bookings when it fills up.",
    quote: "We’ll check availability rules, capacity, payments and calendar connections.",
    note: "We’ll agree any payment or calendar connections in writing before building.",
  },
  {
    key: "dashboard", need: "software", name: "Team dashboard",
    description: "See work and sales at a glance.",
    art: "/illustrations/guided/project-dashboard.svg", price: "Fixed build quote",
    scope: ["What should your team see first?", "Choose the part of the business you want to follow."],
    choices: ["Enquiries", "Jobs", "Sales", "Other"],
    brief: ["Where is that information now?", "Name the tool or file you use and who should see the information."],
    placeholder: "For example, installers need jobs from our spreadsheet.",
    example: "A workshop could let managers and installers see jobs by stage from one spreadsheet.",
    quote: "We’ll confirm where the data comes from, how often it changes and who can see it.",
    note: "Describe your data in general terms. Please leave out private customer details.",
  },
  {
    key: "custom", need: "software", name: "Custom software",
    description: "Connect tools or cut repetitive work.",
    art: "/illustrations/guided/project-custom.svg", price: "Fixed build quote",
    scope: ["Which task takes too long?", "Choose the part of your day you’d like to simplify."],
    choices: ["Copying information", "Approvals", "Reporting", "Something else"],
    brief: ["What would you change?", "Describe what happens now and what you’d like instead. Leave out passwords."],
    placeholder: "For example, send approved orders to inventory without retyping them.",
    example: "A distributor could transfer approved orders into its inventory system automatically.",
    quote: "We’ll check each step of the task and which tools need to work together.",
    note: "The build covers the agreed workflow. Third-party subscriptions are separate.",
  },
];

export const getPackage = (key: string) => packages.find(item => item.key === key);
export const packagesFor = (need: Need) => packages.filter(item => item.need === need);

export const scopePrompt = (key: string): Prompt => getPackage(key)?.scope ?? ["What do you need?", "Choose your main goal."];
export const briefPrompt = (key: string): Prompt => getPackage(key)?.brief ?? ["What’s your goal?", "Describe the result you want."];
export const briefPlaceholder = (key: string) => getPackage(key)?.placeholder ?? "Tell us about the work you need.";
export const requiresBrief = (data: Pick<Data, "package" | "scope">) =>
  data.package === "custom" || ["Help me decide", "Wider search", "Other", "Something else"].includes(data.scope);
export const allowsSite = (key: string, detail: string) => key === "website" ? detail === "Redesign" : getPackage(key)?.need !== "software";
export const siteTypes = ["New site", "Redesign"];
export const platforms = ["iPhone", "Android", "Both platforms", "Not sure yet"];
export const adCurrencies = ["USD", "GBP", "EUR", "CAD", "AED", "PKR", "AUD", "INR", "SAR", "NZD"];
export const isCampaign = (key: string) => key === "ads" || key === "social-ads";

// Scope labels are the submitted values. Use the same vocabulary for client, staff and server.
export function scopeErrors(data: ScopeAnswer): Errors {
  const item = getPackage(data.package);
  if (!item || !item.choices.includes(data.scope)) return { scope: "Choose an option to continue." };
  const detail = data.detail.trim();
  if (item.key === "website") return siteTypes.includes(detail) ? {} : { detail: "Choose New site or Redesign." };
  if (item.key === "seo" && data.scope === "More towns") {
    return detail.length <= 120 && validIndustry(detail) && !/[:@<>\r\n]/u.test(detail)
      ? {} : { detail: "Enter at least one town, such as North York." };
  }
  if (!detail) return {};
  if (isCampaign(item.key)) {
    const [currency, amount] = detail.split(" ");
    if (detail === "Not decided" || (adCurrencies.includes(currency) && /^[1-9]\d{0,11}$/.test(amount) && detail === currency + " " + amount)) return {};
    return { detail: "Enter a whole monthly amount above zero, or choose Not decided." };
  }
  if (item.key === "app" && platforms.includes(detail)) return {};
  return { detail: "Check the additional information for this project." };
}

export function scopeSummary(data: ScopeAnswer) {
  const detail = data.detail.trim();
  if (!data.scope) return "";
  if (!detail) return data.scope;
  const extra = isCampaign(data.package)
    ? detail === "Not decided" ? "Ad spend undecided" : detail + " monthly ad spend"
    : detail;
  return data.scope + " · " + extra;
}
