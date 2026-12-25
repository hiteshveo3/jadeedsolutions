import type { Metadata } from "next";
import { ApplicationPage, type ApplicationPageProps } from "@/components/apply/ApplicationPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Apply for a Growth Partnership or software project" },
  description: "Apply for a Growth Partnership or tell us about a software project. There’s no application fee or call to book.",
  alternates: { canonical: `${siteConfig.url}/apply` },
};

export default function ApplyPage({ searchParams }: ApplicationPageProps) {
  return <ApplicationPage placement="apply" searchParams={searchParams} />;
}
