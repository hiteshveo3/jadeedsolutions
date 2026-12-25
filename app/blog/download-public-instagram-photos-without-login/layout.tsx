import { blogDate } from "@/lib/blog-calendar";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import React from "react";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { instagramFruitCover } from "@/lib/blog-cover-art";

const SITE = siteConfig.url.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Bulk download public Instagram photos",
  description:
    "Bulk download photos and videos from a public Instagram profile without logging in, using Python and Instaloader, then optimise them for website SEO.",
  authors: [{ name: "Sameer Ahmad Basra", url: `${SITE}/author/sameer-ahmad-basra` }],
  publisher: "Jadeed Solutions",
  alternates: {
    canonical: `${SITE}/blog/download-public-instagram-photos-without-login`,
  },
  openGraph: {
    type: "article",
    title: "How to Bulk Download Public Instagram Photos Without Login: 2026 Guide",
    description:
      "Bulk download photos and videos from a public Instagram profile without logging in, using Python and Instaloader, then optimise them for website SEO.",
    url: `${SITE}/blog/download-public-instagram-photos-without-login`,
    siteName: "Jadeed Solutions",
    locale: "en_US",
    images: [
      {
        url: `${SITE}${instagramFruitCover.src}`,
        width: instagramFruitCover.width,
        height: instagramFruitCover.height,
        alt: instagramFruitCover.alt,
      },
    ],
    publishedTime: blogDate("download-public-instagram-photos-without-login") + "T08:00:00.000Z",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Bulk Download Public Instagram Photos Without Login: 2026 Guide",
    description:
      "A complete guide to retrieving publicly accessible Instagram media in bulk, organizing it with AI agents, converting to WebP, and preparing it for website image SEO.",
    images: [`${SITE}${instagramFruitCover.src}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      "name": "Jadeed Solutions",
      "url": `${SITE}/`,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE}/logo.png`,
      },
    },
    {
      "@type": "Article",
      "@id": `${SITE}/blog/download-public-instagram-photos-without-login#article`,
      "isPartOf": {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        "name": "Jadeed Solutions",
        "url": `${SITE}/`,
      },
      "headline": "How to Bulk Download Public Instagram Photos Without Login — And Turn Them Into an SEO-Ready Website Image Library",
      "description": "Bulk download photos and videos from a public Instagram profile without logging in, using Python and Instaloader, then optimise them for website SEO.",
      "inLanguage": "en-US",
      "mainEntityOfPage": `${SITE}/blog/download-public-instagram-photos-without-login`,
      "datePublished": blogDate("download-public-instagram-photos-without-login") + "T08:00:00.000Z",
      "dateModified": blogDate("download-public-instagram-photos-without-login") + "T08:00:00.000Z",
      "publisher": {
        "@id": `${SITE}/#organization`,
      },
      "author": {
        "@type": "Person",
        "name": "Sameer Ahmad Basra",
        "url": `${SITE}/author/sameer-ahmad-basra`,
        "jobTitle": "Founder & Technical Lead",
      },
      "articleSection": "Development & SEO",
      "image": `${SITE}${instagramFruitCover.src}`,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE}/blog/download-public-instagram-photos-without-login#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${SITE}/`,
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${SITE}/blog`,
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Bulk Download Instagram Photos Without Login",
          "item": `${SITE}/blog/download-public-instagram-photos-without-login`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/blog/download-public-instagram-photos-without-login#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can you download a public Instagram profile without logging in?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Publicly accessible profile media can be retrieved using tools such as Instaloader in supported circumstances. Instaloader explicitly documents public profiles as supported targets. Platform behavior changes periodically, however, so anonymous access can break when Instagram changes its endpoints.",
          },
        },
        {
          "@type": "Question",
          "name": "Can Instaloader download an entire public profile?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Its normal profile target retrieves profile media rather than requiring you to save posts individually. Large profiles can still be affected by rate limits, endpoint changes or other platform restrictions.",
          },
        },
        {
          "@type": "Question",
          "name": "Do I need an Instagram username and password?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not for the basic public-profile workflow described in this article. Some other features and private content require authentication.",
          },
        },
        {
          "@type": "Question",
          "name": "Why does Instaloader show the ig_business_category_subvertical error?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In 2026, Instagram changes caused web_profile_info to return an HTTP 400 server-side schema error for some professional/business accounts. The problem and a mobile-feed fallback have been resolved in community patches and pull requests.",
          },
        },
        {
          "@type": "Question",
          "name": "Should every downloaded Instagram photograph be added to the website?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Download broadly if you need an archive. Publish selectively. The production website should contain photographs that support the page, demonstrate the service, improve trust or otherwise help the visitor.",
          },
        },
        {
          "@type": "Question",
          "name": "Should Instagram images be converted to WebP?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For website use, modern compressed formats such as WebP can substantially reduce unnecessary image payload compared with publishing large source files unchanged. The exact format, dimensions and quality settings should be determined by the website and browser requirements.",
          },
        },
        {
          "@type": "Question",
          "name": "Can AI create alt text for hundreds of photographs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI can generate useful first drafts at scale, but human review is recommended—particularly where the model cannot know project-specific facts such as material, location or product specification.",
          },
        },
        {
          "@type": "Question",
          "name": "Can ChatGPT, Codex or Antigravity organize hundreds of images?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "They can assist developers in building and executing scripts, manifests and website integration workflows. Agentic coding environments are particularly useful when a task involves coordinated operations across files, terminal commands and source code.",
          },
        },
        {
          "@type": "Question",
          "name": "Is downloading a public photograph the same as having permission to republish it?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Public accessibility and content ownership are separate questions. Before republishing client or third-party material, establish appropriate permission or ownership.",
          },
        },
      ],
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
      <RelatedPosts slug="download-public-instagram-photos-without-login" />
    </>
  );
}
