import { buildSearchIndex } from "@/lib/search/build";

/* The site search index: built once at build time, served as static JSON. Browsers revalidate
   every time (cheap, the CDN keeps it), so a new deploy never serves an old index. */
export const dynamic = "force-static";
// rebuilt hourly so a scheduled article appears on its date without a deploy
export const revalidate = 3600;

export function GET() {
  return Response.json(buildSearchIndex(), {
    headers: { "Cache-Control": "public, max-age=0, must-revalidate" },
  });
}
