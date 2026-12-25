import type { Metadata } from "next";
import { SearchExperience } from "@/components/search/SearchExperience";

/* Full search results. Not indexed: result pages are thin and change with every query. */
export const metadata: Metadata = {
  title: "Search",
  description: "Search Jadeed Solutions: services, industries, articles and answers.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search" },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q ?? "").slice(0, 120);
  return (
    <main className="min-h-[70vh] bg-[#ffffff]">
      <div className="mx-auto w-[min(820px,100%-40px)] pb-20 pt-10 md:pt-16">
        <h1 className="mb-6 text-[clamp(30px,5vw,44px)] leading-[1.15]">Search</h1>
        <SearchExperience mode="page" initialQuery={query} />
      </div>
    </main>
  );
}
