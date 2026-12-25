import { homeFaqs } from "@/components/home/HomeSections";
import { siteConfig } from "@/lib/site";
import { sitemapGroups } from "@/lib/sitemap-data";

/* /llms.txt: a plain-text guide to the site for AI assistants and answer engines (llmstxt.org).
   Built from the same list as sitemap.xml, so it never lists a page that does not exist. */
export const dynamic = "force-static";

export function GET() {
  const base = siteConfig.url.replace(/\/$/, "");
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "Jadeed Solutions builds and runs the digital side of service businesses (website, SEO, social media, software, AI and reporting) as a Growth Partnership: no setup fee and no monthly retainer; the business pays a share of the eligible revenue the work helps bring in, up to 10% for small and new businesses and 5% for larger ones, agreed in writing. Rankings, bookings and revenue are never guaranteed.",
    "",
    "## Key facts", "",
    "- For: local service businesses in the United Kingdom, United States, Canada and United Arab Emirates.",
    "- Price: no setup fee, no monthly fee; up to 10% of eligible collected revenue (small and new businesses) or 5% (larger, established). Terms apply and may change.",
    "- Counted: payments actually received from customers who came through the channels Jadeed runs. Not counted: VAT, refunds, cancelled jobs, existing customers.",
    "- Term: 12 months with a review every quarter, then month to month.",
    "- How to start: a short application at " + base + "/apply; selected applicants get a written assessment.",
    "",
    "## Common questions", "",
    ...homeFaqs.flatMap(([q, answer]) => [`**${q}** ${answer}`, ""]),
    `Contact: ${siteConfig.email} · WhatsApp ${siteConfig.phone}`,
    "",
  ];
  for (const { group, items } of sitemapGroups()) {
    lines.push(`## ${group}`, "");
    for (const item of items) lines.push(`- [${item.title}](${base}${item.path || "/"})`);
    lines.push("");
  }
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
