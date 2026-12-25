import type { Metadata } from "next";
import "./globals.css";
import { GlobalHeader } from "@/components/jadeed-global/GlobalHeader";
import { GlobalFooter } from "@/components/jadeed-global/GlobalFooter";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { FaqMotion } from "@/components/site/FaqMotion";
import { SiteChrome } from "@/components/site/SiteChrome";
import { MotionDefaults } from "@/components/site/MotionDefaults";
import { MainShell } from "@/components/site/MainShell";
import { siteConfig } from "@/lib/site";

// Fonts are self-hosted from app/fonts (latin subset, downloaded from Google Fonts)
// so a build never depends on Google Fonts: on 2026-10-19 Vercel's build failed in
// next/font/google while the same build passed locally.
// Typeface (owner, 19 Dec 2026): Satoshi everywhere, from Fontshare (free for commercial use).
// Headings and body use Regular 400 (Light 300 was tried on 19 Dec and read too thin).
// --font-sans and --font-display are set in globals.css.
const SATOSHI = "https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700&display=swap";

// Pages are rebuilt hourly so scheduled blog articles appear on their date.
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [{ url: "/jadeed-favicon.webp", type: "image/webp" }],
    shortcut: "/jadeed-favicon.webp",
  },
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/jadeed-favicon.webp`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    foundingDate: siteConfig.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: "House No. 5, Street No. 1, New Lahore Road, Pejowali Kalan",
      addressLocality: "Narowal",
      postalCode: "51600",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: ["Pakistan", "United Kingdom", "United States", "Canada", "United Arab Emirates"],
    knowsAbout: ["Local SEO", "Google Ads", "Web development", "Mobile app development", "Conversion optimization", "AI automation"],
    sameAs: [...Object.values(siteConfig.social), siteConfig.trustpilotUrl, siteConfig.clutchUrl, siteConfig.goodfirmsUrl],
  };

  // Browser extensions add attributes to <html> and <body> before React starts; ignore only those.
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={SATOSHI} />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <FaqMotion />
        <SiteChrome>
          <GlobalHeader />
        </SiteChrome>
        <MotionDefaults>
          <MainShell>{children}</MainShell>
        </MotionDefaults>
        <SiteChrome>
          <GlobalFooter />
          <ChatWidget />
        </SiteChrome>
      </body>
    </html>
  );
}
