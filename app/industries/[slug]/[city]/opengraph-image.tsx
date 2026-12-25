/* Area page share image: painted banner, area motif (19 Dec 2026). */
import { paintedOgImage, paintedOgSize } from "@/components/site/paintedOg";
import { allNicheCityParams, getNicheCity } from "@/lib/niches";

export const size = paintedOgSize;
export const contentType = "image/png";
export const alt = "Jadeed Solutions: more jobs from Google in your area";

export function generateStaticParams() {
  return allNicheCityParams();
}

export default async function Image(props: { params: Promise<{ slug: string; city: string }> }) {
  const { slug, city } = await props.params;
  const data = getNicheCity(slug, city);
  if (!data) return paintedOgImage({ motif: "area", title: "More jobs from Google in your area" });
  return paintedOgImage({
    motif: "area",
    kicker: `${data.niche.navLabel} · ${data.city.name}`,
    title: `More ${data.niche.tradeLabel} jobs from Google in ${data.city.name}`,
  });
}
