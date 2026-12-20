import type { FigureChart } from "@/lib/blog";

const colours = { deep: "#BEF70A", mid: "#72B692", ink: "#FFFFFF" };

/** A 10 × 10 grid in which each cell represents one percentage point. */
function Waffle({ parts, callout }: Extract<FigureChart, { kind: "waffle" }>) {
  let sum = 0;
  const spans = parts.map(({ value, tone }) => {
    const start = sum;
    sum += value;
    return { start, end: sum, fill: colours[tone] };
  });
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[200px_1fr]">
      <svg viewBox="0 0 119 119" aria-hidden="true" className="mx-auto w-full max-w-[200px]">
        {Array.from({ length: 100 }, (_, i) => (
          <g key={i} transform={`translate(${(i % 10) * 12} ${Math.floor(i / 10) * 12})`}>
            <rect width="11" height="11" fill="white" opacity=".1" />
            {spans.map(({ start, end, fill }, j) => {
              const left = Math.max(start - i, 0);
              const width = Math.min(end - i, 1) - left;
              return width > 0 && <rect key={j} x={11 * left} width={11 * width} height="11" fill={fill} />;
            })}
          </g>
        ))}
      </svg>
      <div>
        <ul className="space-y-3">
          {parts.map((part) => (
            <li key={part.label} className="flex gap-3 text-[15px] text-white/80">
              <span aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0" style={{ background: colours[part.tone] }} />
              <span className="flex-1">{part.label}</span>
              <span className="text-lg font-semibold text-white">{part.display}</span>
            </li>
          ))}
        </ul>
        {callout && <p className="mt-4 text-sm leading-6 text-white/75">{callout}</p>}
      </div>
    </div>
  );
}

/** The matching numerical tables are available beneath each chart without JavaScript. */
export function ArticleChart({ chart }: { chart: FigureChart }) {
  switch (chart.kind) {
    case "waffle":
      return <Waffle {...chart} />;
    case "share-bands":
      return (
        <ul className="space-y-6">
          {chart.bars.map((bar) => (
            <li key={bar.label}>
              <p className="text-base text-white">{bar.label}</p>
              <div aria-hidden="true" className="my-2 h-8 overflow-hidden rounded bg-white/20">
                <div className="h-full bg-[#BEF70A]" style={{ width: `${bar.value}%` }} />
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <strong className="text-lg text-[#BEF70A]">{bar.display}</strong>
                <span className="text-right text-sm text-white/75">Remainder · {bar.rest}</span>
              </div>
            </li>
          ))}
        </ul>
      );
    case "compare":
      return (
        <dl className="divide-y divide-white/10 rounded-2xl bg-white/[0.05] px-5">
          {chart.rows.map((row) => (
            <div key={row.label} className="grid grid-cols-2 gap-4 py-4 sm:grid-cols-[2fr_1fr_1fr]">
              <dt className="col-span-2 self-center text-white/[0.84] sm:col-span-1">
                {row.label}
                {row.hint && <span className="mt-1 block text-sm text-white/65">{row.hint}</span>}
              </dt>
              <dd><span className="block text-sm text-white/70">{chart.a}</span><strong className="text-xl text-[#BEF70A]">{row.a}</strong></dd>
              <dd><span className="block text-sm text-white/70">{chart.b}</span><strong className="text-xl text-white">{row.b}</strong></dd>
            </div>
          ))}
        </dl>
      );
    case "bars":
      return (
        <div className="space-y-6">
          {chart.groups.map((group) => {
            const max = Math.max(...group.rows.map((row) => row.value)) || 1;
            return (
              <div key={group.label}>
                <h4 className="mb-3 font-semibold text-white">{group.label}</h4>
                <ul className="space-y-3">
                  {group.rows.map((row) => (
                    <li key={row.label} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-[15px] sm:grid-cols-[8rem_1fr_5rem]">
                      <span className="text-white/80">{row.label}</span>
                      <span className="col-span-2 row-start-2 h-5 sm:col-span-1 sm:row-start-auto" style={{ width: `${row.value / max * 100}%`, background: colours[row.tone ?? "deep"] }} />
                      <span className="text-right font-semibold tabular-nums text-white">{row.display}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          {chart.note && <p className="text-sm leading-6 text-white/75">{chart.note}</p>}
        </div>
      );
    case "circles": {
      const max = Math.max(...chart.items.map((item) => item.value)) || 1;
      return (
        <ul className="mx-auto flex max-w-md items-end justify-center gap-6">
          {chart.items.map((item, i) => (
            <li key={item.label} className="min-w-0 flex-1 text-center">
              <span aria-hidden="true" className="mx-auto block aspect-square rounded-full" style={{ width: `${Math.sqrt(item.value / max) * 100}%`, background: i ? colours.deep : colours.mid }} />
              <span className="mt-3 block text-lg font-semibold text-white">{item.display}</span>
              <span className="text-sm text-white/75">{item.label}</span>
            </li>
          ))}
        </ul>
      );
    }
    case "flow":
      return (
        <div>
          <div className="rounded-2xl border border-[#BEF70A]/25 bg-[#BEF70A]/[0.07] p-4 text-center">
            <p className="text-lg font-semibold text-[#BEF70A]">{chart.from.title}</p>
            {chart.from.note && <p className="mt-1 text-sm text-white/80">{chart.from.note}</p>}
          </div>
          <ul className="ml-4 space-y-3 border-l border-white/25 pl-5 pt-4">
            {chart.to.map((item) => (
              <li key={item.label} className="relative rounded-xl bg-white/[0.06] px-4 py-3 before:absolute before:-left-5 before:top-1/2 before:h-px before:w-5 before:bg-white/25 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <span className="block font-semibold text-white">{item.label}</span>
                {item.note && <span className="text-sm text-white/75">{item.note}</span>}
              </li>
            ))}
          </ul>
          {chart.foot && <p className="mt-4 text-sm leading-6 text-white/75">{chart.foot}</p>}
        </div>
      );
  }
}
