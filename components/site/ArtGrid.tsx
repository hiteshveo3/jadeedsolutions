import { Spot } from "@/components/site/Spot";
import { artLabel } from "@/components/site/art-map";
import type { ArtSet } from "@/lib/art-placements";

/** A section of Jadeed illustrations with short labels. Up to 12 show at once; longer sets show 10 and open the rest on request. */
export function ArtGrid({ set, tone = "white" }: { set: ArtSet; tone?: "white" | "sage" }) {
  const items = set.items.map((it) => (typeof it === "string" ? { art: it, label: artLabel(it) } : { art: it[0], label: it[1] }));
  const cut = items.length > 12 ? 10 : items.length;
  const first = items.slice(0, cut);
  const rest = items.slice(cut);
  const bg = tone === "sage" ? "bg-[#f4f6ef]" : "bg-[#ffffff]";
  const card = tone === "sage" ? "bg-[#ffffff]" : "bg-[#f4f6ef]";
  const tile = (it: { art: string; label: string }) => (
    <li key={it.art} className={`flex flex-col items-center rounded-[14px] px-3 pb-4 pt-3 text-center ${card}`}>
      <Spot name={it.art} size={96} art />
      <span className="mt-1 text-[14.5px] leading-snug text-[#0b1f10]">{it.label}</span>
    </li>
  );
  const grid = "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5";
  return (
    <section className={`${bg} py-16 md:py-20`} aria-labelledby={`art-${set.id}`}>
      <div className="mx-auto w-[min(1200px,100%-40px)]">
        <div className="mb-9 max-w-[760px]">
          {set.kicker && <p className="text-[14px] font-semibold text-[#2e7d3c]">{set.kicker}</p>}
          <h2 id={`art-${set.id}`} className="mt-2.5 text-[clamp(28px,4.4vw,40px)] leading-[1.18]">{set.title}</h2>
          {set.lead && <p className="mt-3.5 text-[18px] text-[#4a544a]">{set.lead}</p>}
        </div>
        <ul className={grid}>{first.map(tile)}</ul>
        {rest.length > 0 && (
          <details className="group mt-3">
            <summary className="cursor-pointer list-none py-3 text-[15px] font-medium text-[#0b1f10] underline decoration-[#0b1f10]/30 underline-offset-4 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Show all {items.length}</span>
              <span className="hidden group-open:inline">Show fewer</span>
            </summary>
            <ul className={grid}>{rest.map(tile)}</ul>
          </details>
        )}
      </div>
    </section>
  );
}
