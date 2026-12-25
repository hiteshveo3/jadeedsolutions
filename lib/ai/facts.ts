import { partnershipCopy } from "@/lib/partnership";
import { siteConfig } from "@/lib/site";

/* The business facts every Jadeed AI feature may use: the site chat (/api/ask), "Draft with
   AI" in Teach Jadeed AI, and the client portal's assistant. One place, so they never drift. */
export const FACTS = `- Jadeed Solutions: local SEO, conversion websites, mobile apps and Google Ads for local service businesses in the UK, US, Canada and UAE. A small remote team in Narowal, Pakistan, led by founder Sameer Ahmad Basra. Jadeed Marketing is the company's US brand.
- You can request a separate quote for SEO, a website, ad management or software through the application. Existing clients keep their signed terms. Ad spend is paid by the client straight to Google or Meta, never marked up.
- Growth Partnership: ${partnershipCopy.oneLiner} ${partnershipCopy.upfront}
- ${partnershipCopy.qualified} Clicks, leads, calls and bookings alone are not results.
- ${partnershipCopy.untracked}
- ${partnershipCopy.proof}
- ${partnershipCopy.percentageRule}
- ${partnershipCopy.attributionWindow}
- ${partnershipCopy.existingCustomers}
- ${partnershipCopy.repeatCustomers}
- ${partnershipCopy.refunds}
- ${partnershipCopy.tracking}
- ${partnershipCopy.statement}
- ${partnershipCopy.officialInvoices}
- ${partnershipCopy.callLog}
- ${partnershipCopy.endingTail}
- ${partnershipCopy.noPromise} Evidence is asked for per job as described above; never bank statements as routine.
- ${partnershipCopy.bigTicket} ${partnershipCopy.customVariant}
- ${partnershipCopy.commitment}
- ${partnershipCopy.territoryRule} Never say an area is open; the team confirms availability after the written assessment.
- Regulated professions (law, healthcare, mortgage, settlement services) get a proposal only after legal review; never quote them a percentage.
- ${partnershipCopy.ownership}
- Proof: Alpha Movers (London removals) and Just Shine (Abu Dhabi cleaning) are real clients with case studies. Public reviews: Trustpilot (3 reviews, 4.0) and Clutch (1 review, 5.0); there is no Google review profile, so never quote a Google rating. A small, growing client list; never quote a client count. Never invent results, reviews or clients.
- Contact: WhatsApp ${siteConfig.phone}, email ${siteConfig.email}, or the guided application on /apply. Sameer reads every application; no reply time is promised because clients are in other time zones. US applicants are answered by email, others on WhatsApp when a number is supplied or by email.`;
