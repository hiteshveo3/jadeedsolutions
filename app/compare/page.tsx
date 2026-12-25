import type { Metadata } from "next";
import { comparisons } from "@/lib/comparisons";
import { siteConfig } from "@/lib/site";
import { ButtonLink, FeatureGrid, PageHero, Section, SectionHeader } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Jadeed vs Fiverr, Upwork and agencies",
  description:
    "How Jadeed Solutions compares with Fiverr, Upwork, DIY website builders and agencies for a local service business, and when each one is the better choice.",
  alternates: { canonical: `${siteConfig.url}/compare` },
};

const matrix: { label: string; values: [string, string, string, string] }[] = [
  { label: "Website, SEO & apps from one team", values: ["Rarely", "No", "Often", "Yes"] },
  { label: "Built around local service bookings", values: ["Varies", "No", "Varies", "Yes"] },
  { label: "Optional fee tied to bookings", values: ["No", "No", "Rarely", "Up to 10%, or 5% for larger firms"] },
  { label: "Ongoing SEO & monthly reporting", values: ["Varies", "No", "Yes", "Yes"] },
  { label: "Who manages the work", values: ["You", "You", "Account manager", "Founder-led team"] },
];

const columns = ["Freelancers", "DIY builders", "Big agencies", "Jadeed"];

export default function CompareHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Compare"
        title={<>Jadeed vs<span className="block text-[#0b1f10]">the usual alternatives.</span></>}
        lead="Honest comparisons with freelancers, DIY website builders and traditional agencies — and why a remote, founder-led team works for UK & USA local services."
        actions={
          <>
            <ButtonLink href="/contact">Apply for partnership</ButtonLink>
            <ButtonLink href="/pricing" variant="outlineLight">See pricing</ButtonLink>
          </>
        }
      />

      <Section tone="cream" labelledBy="comparisons-heading">
        <SectionHeader id="comparisons-heading" eyebrow="Side by side" title="Pick a comparison" />
        <div className="mt-10 md:mt-14">
          <FeatureGrid
            columns={2}
            items={comparisons.map((comparison) => ({
              eyebrow: comparison.navLabel,
              title: comparison.competitor,
              text: comparison.intro,
              href: `/compare/${comparison.slug}`,
              linkLabel: "Read the comparison",
            }))}
          />
        </div>
      </Section>

      <Section tone="green" labelledBy="matrix-heading">
        <SectionHeader id="matrix-heading" tone="green" eyebrow="At a glance" title="How the options compare" lead="A quick summary. Every business is different — the detailed pages explain the trade-offs." />
        <div className="jt-wrap mt-10">
          <table className="jt min-w-[720px]">
            <thead>
              <tr>
                <th scope="col">What matters</th>
                {columns.map((column) => (
                  <th key={column} scope="col" className={column === "Jadeed" ? "jt-us" : ""}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td key={`${row.label}-${index}`} className={columns[index] === "Jadeed" ? "jt-us" : ""}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
