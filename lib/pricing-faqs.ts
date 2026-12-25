import { partnershipCopy as c } from "@/lib/partnership";

/** Pricing questions: ONE list for the visible page, its FAQPage schema, site search and Jadeed AI
 *  (brief F11, 21 Dec 2026). Each `id` is a permanent anchor on /pricing (#faq-<id>): never rename one.
 *  Answers come from lib/partnership.ts, so they always match the terms. Standard terms first; anything
 *  that only a custom agreement can change says so. */
export const pricingFaqs: { id: string; q: string; a: string }[] = [
  { id: "upfront", q: "Is there an upfront or monthly fee?", a: c.upfront },
  { id: "rate", q: "Which rate applies to me?", a: c.percentageRule },
  { id: "result", q: "What counts as a result?", a: `${c.qualified} ${c.notBillable}` },
  { id: "repeat", q: "Do repeat bookings count?", a: c.repeatCustomers },
  { id: "term", q: "How long is the commitment?", a: c.commitment },
  { id: "ownership", q: "Who owns the domain and accounts?", a: `You do. ${c.ownership} ${c.directCosts}` },
  {
    id: "retainer",
    q: "How is this different from an agency retainer?",
    a: `A retainer is a fixed monthly fee whatever happens. On the standard Growth Partnership there is no setup fee and no monthly fee: we are paid a share of eligible revenue only after your customers pay you. If you would rather pay a fixed price for one service or for software, we quote it separately, with no ongoing share. ${c.noPromise}`,
  },
  { id: "tracking", q: "How do you track which revenue came through you?", a: `${c.tracking} ${c.proof} ${c.disputes}` },
  { id: "old-number", q: "What if a customer saw your website but called my old number?", a: c.untracked },
  { id: "reporting-time", q: "I am busy. How much work does the reporting take?", a: `Very little. ${c.statement} ${c.callLog}` },
  { id: "invoices", q: "How do I know an invoice really comes from Jadeed?", a: c.officialInvoices },
  {
    id: "large-orders",
    q: "Why a lower percentage for large orders such as furniture?",
    a: `${c.bigTicket} For example, on a customer order of AED 20,000 a 5% fee is AED 1,000 and you keep AED 19,000, only after the customer has paid you. This is an example, not a quote.`,
  },
  {
    id: "no-sales",
    q: "What if no sales come?",
    a: `On the standard Growth Partnership, no paid customers means no fee. ${c.noPromise}`,
  },
  { id: "refunds", q: "What happens if a job is cancelled or refunded?", a: `No fee is due on a job that is cancelled or never paid. ${c.refunds}` },
  { id: "ending", q: "What happens if the partnership ends?", a: `${c.endingTail} ${c.ownership}` },
  {
    id: "existing-customers",
    q: "Do I pay fees on existing customers or direct referrals?",
    a: `No. ${c.existingCustomers} Word-of-mouth referrals you win yourself are excluded too. Fees apply only to new customers who first reach you through the channels we build and run.`,
  },
  {
    id: "ad-budget",
    q: "How is advertising budget handled?",
    a: "Your advertising budget is paid directly to Google or Meta through your own payment method, so we never hold it and add no markup. Ad spend is optional and agreed with you in writing before any is spent.",
  },
  {
    id: "contracts",
    q: "How are recurring commercial contracts handled?",
    a: `${c.repeatCustomers} For recurring maintenance or commercial cleaning contracts, a shorter window can be written into your agreement, so you never pay a share indefinitely on an established client.`,
  },
  { id: "competitors", q: "Will you work with my competitors?", a: `${c.territoryRule} ${c.territoryCooperation}` },
  {
    id: "regulated",
    q: "Do you work with lawyers, clinics or mortgage brokers?",
    a: `Only on a custom basis. ${c.regulated} ${c.customVariant}`,
  },
];
