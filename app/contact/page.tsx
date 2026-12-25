import type { Metadata } from "next";
import { ApplicationPage, type ApplicationPageProps } from "@/components/apply/ApplicationPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and apply",
  description: "Contact our team in Narowal by WhatsApp, phone or email, or tell us about your business in a guided application.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage({ searchParams }: ApplicationPageProps) {
  return <ApplicationPage placement="contact" searchParams={searchParams} />;
}
