import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

const title = "Pricing: the Growth Partnership";
const description = "A revenue-linked partnership for service businesses: up to 10% of eligible collected revenue, 5% for larger businesses. 12-month initial term.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/pricing` },
  openGraph: { title, description, url: `${siteConfig.url}/pricing`, siteName: siteConfig.name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
