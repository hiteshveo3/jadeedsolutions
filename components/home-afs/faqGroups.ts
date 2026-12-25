/* Which homepage questions show, under which topic, with the short answer taken from the full one.
   Numbers are positions in homeFaqs. Shared with app/page.tsx so the FAQPage schema matches. */
export const homeFaqGroups: { name: string; items: [number, string][] }[] = [
  { name: "Money", items: [[2, "Up to 10% of eligible revenue"], [5, "No setup or monthly fee"], [3, "Only money actually received"], [4, "No, your costs come out of the rest"], [7, "Agreed in writing first"]] },
  { name: "How it works", items: [[0, "We run digital, you do the work"], [1, "Yes, with real skills"], [6, "A shared record and a monthly statement"]] },
  { name: "Agreement", items: [[9, "12 months, then monthly"], [10, "Assets stay yours; 90-day and 6-month tails"], [11, "No guarantees"]] },
];
