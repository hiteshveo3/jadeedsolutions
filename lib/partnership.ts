/**
 * The Growth Partnership: one source for the public terms (owner approved, 8 Dec 2026).
 * Up to 10% of eligible collected revenue for small and new businesses, 5% for larger ones,
 * 12-month initial term, then month to month. No guarantees. Existing clients keep the
 * terms in their signed agreements.
 */

export const partnership = {
  name: "Growth Partnership",
  /** Standard local-service percentage of a paid invoice. High-value work is custom. */
  feePercent: 10,
  largeFeePercent: 5,
  minimumTermMonths: 12,
  noticeDays: 30,
  attributionDays: 90,
  repeatMonths: 6,
  reactivationInactiveMonths: 12,
  flatRateReviewMonths: 12,
  auditReplyHours: 24,
  /** Days a client has to dispute a monthly statement before it counts as accepted. */
  statementReviewDays: 7,
} as const;

/* How the dashboard decides whether a customer is billable (see Qualified-and-Invoicing-Policy.md). */

/** "How did you find us?" answers, and what each means for a fee. */
export const HOW_FOUND = [
  { value: "website", label: "Our website", billable: "yes" },
  { value: "google", label: "Google search or Maps", billable: "yes" },
  { value: "ai", label: "An AI answer (ChatGPT, Google AI)", billable: "yes" },
  { value: "tracked-call", label: "Tracked phone number", billable: "yes" },
  { value: "tracked-whatsapp", label: "Tracked WhatsApp link", billable: "yes" },
  { value: "ads", label: "Ads Jadeed runs", billable: "yes" },
  { value: "referral", label: "Referral or word of mouth", billable: "no" },
  { value: "existing", label: "Already our customer", billable: "no" },
  { value: "walk-in", label: "Walk-in or old contact", billable: "no" },
  { value: "unknown", label: "Not sure yet", billable: "review" },
] as const;
export type HowFound = (typeof HOW_FOUND)[number]["value"];

/** Paid jobs at or above this (in cents) need the client's own invoice or quotation number. About £300. */
const PROOF_FROM_CENTS: Record<string, number> = { GBP: 30_000, USD: 38_000, EUR: 35_000, CAD: 52_000, AED: 140_000, PKR: 10_000_000 };
export const proofFromCents = (currency: string) => PROOF_FROM_CENTS[currency] ?? 30_000;

/** Paid jobs at or above this (in cents) also need a payment screenshot. About £1,000. */
const LARGE_FROM_CENTS: Record<string, number> = { GBP: 100_000, USD: 125_000, EUR: 115_000, CAD: 170_000, AED: 460_000, PKR: 33_000_000 };
export const largeFromCents = (currency: string) => LARGE_FROM_CENTS[currency] ?? 100_000;

/** The two proof thresholds in plain words, per currency, read from the tables above (copy only). */
const money = (cents: number, currency: string) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 0 }).format(cents / 100);
const thresholdList = (table: Record<string, number>) =>
  `${money(table.GBP, "GBP")} (${["USD", "EUR", "CAD", "AED"].map((c) => money(table[c], c)).join(", ")})`;
export const proofThresholdText = { reference: thresholdList(PROOF_FROM_CENTS), confirmation: thresholdList(LARGE_FROM_CENTS) };

export type Qualification = "qualified" | "review" | "not_qualified";

export const QUALIFICATION_LABEL: Record<Qualification, string> = {
  qualified: "Qualified",
  review: "To review",
  not_qualified: "Not billable",
};

const dayNumber = (date: string) => Math.floor(Date.parse(`${date}T00:00:00Z`) / 86_400_000);

/**
 * The automatic first look at a result. Only a "paid" customer can be billed, so this decides
 * qualified / to review / not billable from how they were found and how long the job took to pay.
 * An admin can overrule it with a written reason.
 */
export function assessResult(input: { howFound?: string; firstContact: string; paidOn?: string; windowDays?: number }): { qualification: Qualification; note: string } {
  const found = HOW_FOUND.find((option) => option.value === input.howFound);
  if (found?.billable === "no") return { qualification: "not_qualified", note: `${found.label}: not a Jadeed result.` };
  const window = input.windowDays ?? partnership.attributionDays;
  if (input.paidOn && dayNumber(input.paidOn) - dayNumber(input.firstContact) > window) return { qualification: "review", note: `Paid more than ${window} days after the first contact.` };
  if (!found || found.billable === "review") return { qualification: "review", note: "How this customer found the business is not confirmed yet." };
  return { qualification: "qualified", note: "" };
}

/** A result needs all four. */
export const resultConditions = [
  {
    title: "It came through Jadeed",
    body: "The customer first reached you through the marketing we built and run — a tracked call, form, message or booking from the channels in your agreement.",
  },
  { title: "They were new to you", body: "The customer was not already your customer or in your pipeline before they contacted you through our channel." },
  { title: "The work was completed", body: "The job was actually done, not just quoted or booked." },
  { title: "You were paid", body: "The customer paid you. Our fee is worked out on paid work only." },
] as const;

/** Never a result on their own. */
export const notResults = ["A click", "An impression", "A lead or form", "A phone call", "A booking on its own"] as const;

const p = partnership;

/** Plain-words copy shared by every page. */
export const partnershipCopy = {
  oneLiner: "We build and run the digital side of your service business and are paid a share of the eligible revenue it helps bring in.",
  upfront: "No upfront fee and no fixed monthly fee for selected partners. Your domain is in your name and paid by you; other third-party costs, such as hosting or advertising, are agreed in writing before they are incurred.",
  whatIsFree: "Calls, leads, clicks and quotes cost you nothing.",
  feeShort: `Up to ${p.feePercent}% of eligible revenue`,
  percentageRule: `Small and new businesses pay up to ${p.feePercent}% of eligible collected revenue; larger, established businesses pay ${p.largeFeePercent}%. The exact rate is agreed per business, in writing, before work starts, and changes only with the written approval of both sides.`,
  flatRate: `Flat rates differ by service type. We weigh average job value and margin, keyword difficulty, lead quality, close rate, seasonality, service-area competition, fulfilment capacity and the effort required to win the work. An agreed rate is reviewed at most once every ${p.flatRateReviewMonths} months.`,
  termShort: `${p.minimumTermMonths}-month partnership, reviewed every quarter`,
  commitment: `${p.minimumTermMonths}-month initial term with a review every three months, then month to month. Either side can end it with ${p.noticeDays} days' written notice. Ending early means settling outstanding payments and any development cost recovery agreed in advance; you also have a fair exit if we materially fail to deliver.`,
  attributionWindow: `A customer is attributable when their first contact comes through a Jadeed-controlled channel and the job is completed and paid within ${p.attributionDays} days — a working default the agreement can adjust for longer sales cycles.`,
  existingCustomers: "Customers you already had, and work you win independently, are not included.",
  repeatCustomers: `Repeat bookings from customers who came through our channels count while the partnership is active, and for ${p.repeatMonths} months after it ends, unless your agreement says otherwise.`,
  refunds: "If a customer's payment is refunded, reversed or charged back, no fee is due on it; a fee already paid is credited against the next settlement.",
  invoicing: "Earned fees are batched after your customer pays. The invoice threshold and schedule are agreed for each business.",
  tracking: "We record every tracked call, WhatsApp message and form for you in a shared record both sides can see: lead, contacted, booked, completed, paid. You are busy running the business, so we do the writing. Once a week we check with you in a short message or call which jobs happened and what was paid, and you only need to correct us if we are wrong.",
  trust: "You know your business better than anyone, so we keep this light: we do the record-keeping and you tell us what happened with the customers we send. In return, we ask for the access and cooperation the digital side needs — the website, tracking and profiles we run for you — and we always explain why we need it.",
  qualified: `A customer counts as a result only when all four are true: they first reached you through a Jadeed-controlled channel (a tracked call, WhatsApp link, form or booking); they were new to you, not already your customer; the job was completed; and they paid you within ${p.attributionDays} days of that first contact. The fee is worked out on money you actually received.`,
  notBillable: "Never billable: a click, a lead or a call on its own, spam, wrong numbers, customers outside your area, customers you already had, refunded or cancelled jobs, and VAT or sales tax.",
  untracked: "If a customer saw your website but then called your old number or walked in, we check in a fixed order and stop at the first answer: is there a tracked contact; does your own record say how they found you (we ask every new customer, \"How did you find us?\"); can you show an earlier dated relationship. If it is still unclear after a short monthly review, there is no fee. We never bill a guess.",
  proof: `How much proof a paid job needs depends on its size. Jobs from ${proofThresholdText.reference} carry your own invoice or quotation number. Jobs from ${proofThresholdText.confirmation} also need a payment confirmation with names and card numbers hidden. For smaller jobs your word is enough, and we check a few at random each month.`,
  statement: `Each month we send a statement: a plain list of the paid jobs we plan to invoice. You have ${p.statementReviewDays} days to tell us a line is wrong. If you do not reply, we take it as correct and send the invoice. This means you never have to fill in anything yourself.`,
  officialInvoices: "Every Jadeed invoice is created and sent from your Jadeed dashboard, with a number like JS-2026-0001. Our bank details appear only there and in your agreement. An invoice, bank detail or payment link that reaches you any other way, including WhatsApp, email or SMS, is not from us; please ignore it and tell us. If our bank details ever change, we confirm it by phone on the number we have on file.",
  callLog: "We track calls with a dedicated phone number that forwards to your own phone, so you change nothing. We keep a simple log: when the call came, which channel, how long, and the caller's number. We do not record calls unless you ask for it, and then only with a notice and after checking the rules for your country.",
  endingTail: `If the partnership ends, customers we recorded before the end date still count when the job is completed and paid within ${p.attributionDays} days of their first contact. Customers who first contact you after the end date do not. We send a final statement and hand over your website and accounts as the agreement sets out.`,
  /** Approved by Sameer, 20 Dec 2026: partnerships are long term; small or short work is software only. */
  longTerm: "Partnerships are for businesses that can grow with us over the long term. If you only need software built, we can quote it as a fixed-price software project. That covers the build only, not the marketing, reporting or growth work of a partnership.",
  noPromise: "We do not promise sales, bookings or first place on Google. We build and run the digital side. You still answer the customers and give the price.",
  bigTicket: "Larger, established businesses with big orders, such as furniture, interiors or building work, can be agreed at 5%.",
  customVariant: "Eligibility, scope and rate are set out in your individual agreement.",
  disputes: "If an entry is ever in question, we may ask for an invoice reference, a payment-processor confirmation or a redacted document for that one job. We never ask for bank statements as routine, and we never publish your customers' invoices.",
  directCosts: "You pay your domain, optional ad spend and any cloud usage directly, through accounts in your own name. Nothing is billed through us or marked up.",
  ownership: "Your domain, website, Google Business Profile and accounts stay in your name.",
  territoryRule: "During an active exclusive partnership, we generally don't work with a competing business in the same agreed territory. The territory is defined in writing when we sign — not every city is automatically exclusive.",
  territoryCooperation: "Exclusivity works because the system can run. If tracking or agreed access keeps getting switched off, or outcomes stop being reported, we raise it with you first and agree a reasonable time to sort it out. Only if it continues might campaigns or exclusivity pause, as the agreement sets out.",
  regulated: "Regulated professions use a jurisdiction-specific arrangement only after qualified legal review; we do not publish a percentage-of-fees or per-client offer for them.",
  partnership: "You know your customers, your crews and your margins better than anyone, and we listen to that. We bring the digital side — the website, search, tracking and how you appear online — and ask you to weigh our recommendations there seriously. Neither of us runs the other's business; we both get paid when the work does.",
} as const;

/** How a territory can be drawn. */
export const territoryOptions = [
  "A service radius around your base",
  "A cluster of postcodes or ZIP codes",
  "A city boundary, where that matches how you work",
] as const;

/** Who the model works for. Guidance, not a rigid checklist. */
export const goodFit = [
  "A working phone line and a way to answer new enquiries quickly",
  "The ability and capacity to take on more work",
  "Job margins that leave room for a fee",
  "Willingness to keep tracking in place (the tracked number and WhatsApp link) and answer a short weekly message about which jobs happened",
  "Openness to our recommendations on the website, search and how you appear online",
] as const;

/** The full plain-language terms, in the order the pricing page lists them. */
export const partnershipTerms = [
  `A result counts only when the customer came through Jadeed, the job was completed, and you were paid. ${partnershipCopy.whatIsFree}`,
  partnershipCopy.percentageRule,
  partnershipCopy.attributionWindow,
  partnershipCopy.existingCustomers,
  partnershipCopy.repeatCustomers,
  partnershipCopy.refunds,
  partnershipCopy.invoicing,
  partnershipCopy.qualified,
  partnershipCopy.untracked,
  partnershipCopy.proof,
  partnershipCopy.tracking,
  partnershipCopy.statement,
  partnershipCopy.officialInvoices,
  partnershipCopy.callLog,
  partnershipCopy.commitment,
  partnershipCopy.endingTail,
  partnershipCopy.directCosts,
  partnershipCopy.ownership,
  partnershipCopy.territoryRule,
  partnershipCopy.regulated,
  partnershipCopy.noPromise,
] as const;

/** Sources for the regulated-professions note (verified on Jadeed Marketing's pricing page). */
export const regulatedSources = [
  {
    href: "https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_5_4_professional_independence_of_a_lawyer/",
    label: "ABA Model Rule 5.4",
  },
  {
    href: "https://oig.hhs.gov/fraud/enforcement/types-of-civil-monetary-penalties-and-affirmative-exclusions/",
    label: "HHS OIG anti-kickback overview",
  },
  {
    href: "https://www.consumerfinance.gov/compliance/compliance-resources/mortgage-resources/real-estate-settlement-procedures-act/real-estate-settlement-procedures-act-faqs/",
    label: "CFPB RESPA FAQs",
  },
] as const;
