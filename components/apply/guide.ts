import { isUS, OTHER_TRADE, short, trades, validBrief, validCapacity, validDeadline, validIndustry, validName, validRevenue, validSite, validWhatsapp, type Data, type Errors, type Need } from "./application";
import { allowsSite, getPackage, requiresBrief, scopeErrors, scopeSummary, services } from "./catalog";
import { ambiguousArea, displayArea, validArea } from "./area";
import { z } from "zod";

const email = z.string().trim().email().max(200);

export type Step = "service" | "package" | "business" | "location" | "revenue" | "scope" | "work" | "contact";
export type Panel = "details" | "next" | "review" | "fit" | "pricing";
export const stepsFor = (need: Need): Step[] => need !== "partnership"
  ? ["service", "package", "business", "location", "scope", "work", "contact"]
  : ["service", "business", "location", "revenue", "work", "contact"];

export const labels: Record<Step, string> = {
  service: "Service", package: "Package", business: "Business", location: "Location",
  revenue: "Revenue", scope: "Scope", work: "Project", contact: "Contact details",
};

export { services };
const guidedIcons: Record<string, string> = {
  "02-website": "guided-contact/02-website.webp",
  "04-map-pin": "guided-contact/04-map-pin.webp",
  "05-ai-assistant": "guided-contact/05-ai-assistant.webp",
  "07-software-dashboard": "guided-contact/07-software-dashboard.webp",
  "09-reply": "guided-contact/09-reply.webp",
  "108-vacuum": "guided-contact/108-vacuum.webp",
  "110-toolbox": "guided-contact/110-toolbox.webp",
  "14-booking-confirmed": "guided-contact/14-booking-confirmed.webp",
  "17-review-star": "guided-contact/17-review-star.webp",
  "18-rising-bars": "guided-contact/18-rising-bars.webp",
  "20-partnership": "guided-contact/20-partnership.webp",
  "21-contract": "guided-contact/21-contract.webp",
  "28-application-form": "guided-contact/28-application-form.webp",
  "38-laptop": "guided-contact/38-laptop.webp",
  "39-design-tools": "guided-contact/39-design-tools.webp",
  "44-moving-van": "guided-contact/44-moving-van.webp",
  "49-globe": "guided-contact/49-globe.webp",
  "51-automation-gear": "guided-contact/51-automation-gear.webp",
  "35-wallet": "wallet-1024.png",
  "25-inbox": "review-01/25-inbox.png",
  "26-envelope": "review-01/26-envelope.png",
  "13-booking-diary": "review-01/13-diary.png",
  "40-megaphone": "review-01/40-megaphone.png",
};

// Characters and furniture use high-density PNGs exported from clay-70.
export const clay = (file: string) =>
  guidedIcons[file] ? "/lab-icons/" + guidedIcons[file] : "/illustrations/guided/" + file + ".png";
export const thumbnail = (art?: string) => "/illustrations/guided/" + (art?.split("/").pop() ?? "shop.png");
export const replyChannel = (d: Data) => !d.country || isUS(d.country) || !d.whatsapp.trim() ? "Email" : "WhatsApp";

export function check(step: Step, d: Data): Errors {
  const errors: Errors = {};
  switch (step) {
    case "package":
      if (getPackage(d.package)?.need !== d.need) errors.package = "Choose a project to continue.";
      break;
    case "business":
      if (d.need === "partnership" && !trades.some(t => t.name === d.trade)) errors.trade = "Choose a business to continue.";
      else if ((d.trade === OTHER_TRADE || d.need !== "partnership") && !validIndustry(d.industry))
        errors.industry = "Name your type of business, such as a dental clinic.";
      break;
    case "location":
      if (!validArea(d.city, d.country)) errors.city = ambiguousArea(d.city)
        ? "Choose a match or include the country, such as London, UK." : "Enter a city, country or area name.";
      break;
    case "revenue":
      if (!validRevenue(d.country, d.revenue)) errors.revenue = "Choose a range or give an estimate in whole numbers.";
      break;
    case "scope": return scopeErrors(d);
    case "work":
      if ((d.goals.trim() || (d.need !== "partnership" && requiresBrief(d))) && !validBrief(d.goals))
        errors.goals = "Use a few words to describe the result you want, such as more bookings.";
      if (d.need === "partnership" && !validCapacity(d.capacity)) errors.capacity = "Enter a number or a short estimate, such as two jobs a week.";
      if (d.need !== "partnership" && !validDeadline(d.deadline)) errors.deadline = "Choose today or a future date, or leave it blank.";
      if (allowsSite(d.package, d.detail) && !validSite(d.site)) errors.site = "Enter a website such as example.com, or leave it blank.";
      break;
    case "contact":
      if (!validName(d.name)) errors.name = "Enter your name.";
      if (!email.safeParse(d.email).success) errors.email = "Enter an email address such as name@example.com.";
      if (d.country && !isUS(d.country) && !validWhatsapp(d.whatsapp)) errors.whatsapp = "Start with + and your country code, for example +44 7700 900123.";
      if (!d.consent) errors.consent = "Confirm we can use these details to reply.";
  }
  return errors;
}

export function answer(d: Data, step: Step, full = false) {
  switch (step) {
    case "service": return services[d.need].name;
    case "package": return getPackage(d.package)?.name ?? "";
    case "business": return d.trade === OTHER_TRADE || d.need !== "partnership" ? d.industry.trim() : trades.find(t => t.name === d.trade)?.short ?? "";
    case "location": return displayArea(d.city, d.country);
    case "revenue": {
      const value = (full ? d.revenue : short(d.revenue)).replace(/^([A-Z]{3} )(\d+)\b/, (_, code, n) =>
        code + Number(n).toLocaleString("en-GB"));
      return value + (d.revenue.includes("$") ? " USD" : "");
    }
    case "scope": return scopeSummary(d);
    case "work": return [...d.jobs, d.goals.trim(), allowsSite(d.package, d.detail) && d.site.trim(),
      d.capacity.trim() && "Capacity: " + d.capacity.trim(), d.deadline && "Target: " + d.deadline].filter(Boolean).join(" · ");
    case "contact":
      return (full ? [d.name, d.email, d.whatsapp] : [d.name, d.email || d.whatsapp ? replyChannel(d) : ""])
        .map(s => s.trim()).filter(Boolean).join(" · ");
  }
}
