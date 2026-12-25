export const siteConfig = {
  name: "Jadeed Solutions",
  shortName: "Jadeed",
  tagline: "Business growth and technology partner",
  description:
    "Jadeed Solutions helps local service businesses in the UK, US, Canada and UAE grow through connected SEO, paid acquisition, websites, apps and revenue attribution, delivered as a revenue-linked Growth Partnership.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.jadeedsolutions.com",
  email: "info@jadeedsolutions.com",
  phone: "+92 316 7669343",
  phoneHref: "+923167669343",
  /** WhatsApp chat link (same number, no +) */
  whatsappHref: "https://wa.me/923167669343",
  address: "House No. 5, Street No. 1, New Lahore Road, Pejowali Kalan, Narowal 51600, Pakistan",
  addressLine: "Pejowali Kalan, Narowal 51600, Pakistan · Serving clients worldwide",
  /** Contact page map: a plain location embed (the Google Business Profile was deleted 19 Dec 2026). */
  googleMapsEmbedUrl: "https://www.google.com/maps?q=32.0472304,74.8108009&z=15&output=embed",
  trustpilotUrl: "https://www.trustpilot.com/review/jadeedsolutions.com",
  clutchUrl: "https://clutch.co/profile/jadeed-solutions",
  goodfirmsUrl: "https://www.goodfirms.co/company/jadeed-solutions",
  facebookReviewsUrl: "https://web.facebook.com/jadeedsolution/reviews",
  founded: "2024",
  geo: { latitude: 32.047230420925814, longitude: 74.81080087425822 },
  social: {
    facebook: "https://web.facebook.com/jadeedsolution",
    instagram: "https://www.instagram.com/jadeedsolution/",
    linkedin: "https://pk.linkedin.com/company/jadeed-solutions",
    youtube: "https://www.youtube.com/@JadeedSolution",
  },
} as const;

/**
 * Call-to-action wording by intent, after Jadeed Marketing (siteConfig.cta), so not every
 * button says the same thing. All of them keep the visitor on the site: they lead to the
 * written assessment form (/contact) or to Jadeed AI — never out to WhatsApp (owner, 5 Oct 2026).
 */
export const cta = {
  fit: "See if we're a fit",
  plan: "Apply for partnership",
  area: "Check my area",
  partnership: "Discuss a Growth Partnership",
  review: "Request a growth review",
  audit: "Get my written assessment",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/** Honest homepage / about stats — no inflated client counts */
export const stats = [
  { value: 2024, suffix: "", label: "Founded, in Narowal" },
  { value: 0, suffix: "%", label: "Markup on ad spend" },
  { value: 10, suffix: "%", label: "Up to, of eligible revenue" },
  { value: 12, suffix: " mo", label: "Initial partnership" },
] as const;

/** Default share image (app/opengraph-image.tsx). Pages that set their own openGraph object must
 *  list it, because a page-level openGraph replaces the inherited one, image included. */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Jadeed Solutions: business growth and technology partner for service businesses",
};
