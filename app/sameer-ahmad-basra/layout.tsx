import type { Metadata } from "next";
import { getAuthor } from "@/lib/authors";
import { siteConfig } from "@/lib/site";

/* The founder page is a client component, so its metadata and Person schema live here. */
const author = getAuthor("sameer-ahmad-basra");
const url = `${siteConfig.url}/sameer-ahmad-basra`;
const title = "Sameer Ahmad Basra, Founder of Jadeed Solutions";
const description =
  "Sameer Ahmad Basra founded Jadeed Solutions in 2024. He builds websites, SEO and software for service businesses and works with them as a growth partner.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { type: "profile", title, description, url, siteName: siteConfig.name, images: [author.avatar] },
  twitter: { card: "summary_large_image", title, description },
};

export default function FounderLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    mainEntity: {
      "@type": "Person",
      "@id": `${url}/#person`,
      name: author.name,
      jobTitle: author.role,
      image: `${siteConfig.url}${author.avatar}`,
      sameAs: author.socials?.filter((s) => s.label === "LinkedIn").map((s) => s.href),
      worksFor: { "@id": `${siteConfig.url}/#organization`, name: siteConfig.name },
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
