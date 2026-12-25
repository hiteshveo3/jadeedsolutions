import type { CSSProperties, ReactNode } from "react";
import type { FigureChart } from "@/lib/blog";
import { InlineMarkdown } from "@/components/longform/Markdown";
import { FigureSwitch } from "@/components/longform/FigureSwitch";

/* Figures for long-form posts, in the editorial palette: deep green #2e7d3c for the measured
   value, sage for the rest, ink for emphasis. Square edges on bars and bands, thin lines, no
   shadows. Motion classes (m-*) play once when the figure scrolls into view (globals.css). */

const DEEP = "#2e7d3c";
const MID = "#a9cf98";
const INK = "#0b1f10";
const SOFT = "#f4f6ef";
const EMPTY = "#eceee6";
const CAPTION = "#5a6156";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Tall square bars on a 0–100 track. The value sits inside the fill when it fits, beside it when not. */
function ShareBands({ bars }: Extract<FigureChart, { kind: "share-bands" }>) {
  return (
    <div className="space-y-6">
      {bars.map((bar, i) => {
        const inside = bar.value >= 26;
        return (
          <div key={bar.label}>
            <p className="mb-2 text-[15px] font-medium text-[#0b1f10]">{bar.label}</p>
            <div className="relative flex h-16 w-full bg-[#e6ecdc]">
              <div className="m-grow-x flex h-full items-center justify-start bg-[#2e7d3c] px-3" style={{ width: `${bar.value}%`, ...delay(i * 180) }}>
                {inside && <span className="font-display text-[22px] leading-none [color:#ffffff]">{bar.display}</span>}
              </div>
              {!inside && (
                <span className="m-fade absolute inset-y-0 flex items-center font-display text-[22px] leading-none text-[#0b1f10]" style={{ left: `calc(${bar.value}% + 10px)`, ...delay(i * 180 + 500) }}>
                  {bar.display}
                </span>
              )}
              <span className="absolute inset-y-0 right-3 flex items-center text-right text-[13px] leading-4 text-[#4a544a] sm:text-[14px]">{bar.rest}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** 100 squares filled in order. Fractional parts split a square, so 0.4% shows as 0.4 of one square. */
function Waffle({ parts, callout }: Extract<FigureChart, { kind: "waffle" }>) {
  const fill = { deep: DEEP, mid: MID, ink: INK } as const;
  const cell = 18;
  const gap = 3;
  const step = cell + gap;
  const spans = parts.reduce<{ from: number; to: number; tone: keyof typeof fill }[]>((acc, p) => {
    const from = acc.length ? acc[acc.length - 1].to : 0;
    return [...acc, { from, to: from + p.value, tone: p.tone }];
  }, []);
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-10">
      <svg viewBox={`0 0 ${step * 10 - gap} ${step * 10 - gap}`} className="mx-auto w-full max-w-[220px]" role="img" aria-label={parts.map((p) => `${p.label}: ${p.display}`).join("; ")}>
        {Array.from({ length: 100 }, (_, i) => {
          const x = (i % 10) * step;
          const y = Math.floor(i / 10) * step;
          return (
            <g key={i} className="m-fade" style={delay(i * 9)}>
              <rect x={x} y={y} width={cell} height={cell} fill={EMPTY} />
              {spans
                .filter((s) => s.to > i && s.from < i + 1)
                .map((s) => {
                  const a = Math.max(s.from, i) - i;
                  const b = Math.min(s.to, i + 1) - i;
                  return <rect key={s.tone} x={x + a * cell} y={y} width={(b - a) * cell} height={cell} fill={fill[s.tone]} />;
                })}
            </g>
          );
        })}
      </svg>
      <div>
        <ul className="space-y-3">
          {parts.map((p) => (
            <li key={p.label} className="flex items-baseline gap-3">
              <span className="mt-1 h-3.5 w-3.5 shrink-0 self-start" style={{ background: fill[p.tone] }} aria-hidden="true" />
              <span className="flex-1 text-[15px] leading-6 text-[#2f3a2f]">{p.label}</span>
              <span className="font-display text-[22px] leading-none text-[#0b1f10]">{p.display}</span>
            </li>
          ))}
        </ul>
        {callout && <p className="mt-5 border-t border-[#e3e7dc] pt-4 text-[15px] leading-6 text-[#2f3a2f]">{callout}</p>}
      </div>
    </div>
  );
}

/** Two columns, one row per measure, in Google's flat card look. */
function Compare({ a, b, rows }: Extract<FigureChart, { kind: "compare" }>) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-[#e3e7dc] bg-[#ffffff]">
      <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-center border-b border-[#e3e7dc] bg-[#f4f6ef] px-4 py-3 sm:px-5">
        <span className="text-[13px] text-[#5a6156]">Measure</span>
        <span className="font-display text-[17px] text-[#0b1f10] sm:text-[19px]">{a}</span>
        <span className="font-display text-[17px] text-[#0b1f10] sm:text-[19px]">{b}</span>
      </div>
      {rows.map((row, i) => (
        <div key={row.label} className="m-fade grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-baseline gap-x-2 border-b border-[#e3e7dc] px-4 py-4 last:border-b-0 sm:px-5" style={delay(i * 120)}>
          <span className="pr-2 text-[14px] leading-5 text-[#4a544a] sm:text-[15px]">
            {row.label}
            {row.hint && <span className="mt-0.5 block text-[12px] text-[#5a6156] sm:text-[13px]">{row.hint}</span>}
          </span>
          <span className="font-display text-[20px] leading-none text-[#0b1f10] sm:text-[24px]">{row.a}</span>
          <span className="font-display text-[20px] leading-none text-[#0b1f10] sm:text-[24px]">{row.b}</span>
        </div>
      ))}
    </div>
  );
}

/** Groups of horizontal bars. Every bar starts at zero, so lengths compare honestly within a group. */
function Bars({ groups, note }: Extract<FigureChart, { kind: "bars" }>) {
  let k = 0;
  return (
    <div className="space-y-8">
      {groups.map((group) => {
        const max = Math.max(...group.rows.map((r) => r.value));
        return (
          <div key={group.label}>
            <p className="mb-3 text-[15px] font-medium text-[#0b1f10]">{group.label}</p>
            <ul className="space-y-2.5">
              {group.rows.map((row) => {
                const d = (k++) * 140;
                return (
                  <li key={row.label} className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[120px_minmax(0,1fr)]">
                    <span className="text-[14px] leading-5 text-[#4a544a] sm:text-[15px]">{row.label}</span>
                    <span className="flex items-center gap-3">
                      <span className="m-grow-x block h-9 shrink-0" style={{ width: `calc(${(row.value / max) * 100}% - ${(row.value / max) * 100}px)`, background: row.tone === "mid" ? MID : DEEP, ...delay(d) }} />
                      <span className="m-fade shrink-0 font-display text-[19px] leading-none text-[#0b1f10] sm:text-[21px]" style={delay(d + 400)}>{row.display}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      {note && <p className="text-[13px] leading-5 text-[#5a6156]">{note}</p>}
    </div>
  );
}

/** Circles with areas proportional to the values. */
function Circles({ items }: Extract<FigureChart, { kind: "circles" }>) {
  const max = Math.max(...items.map((i) => i.value));
  const R = 92;
  const radii = items.map((i) => Math.round(R * Math.sqrt(i.value / max) * 10) / 10);
  const gap = 56;
  const width = radii.reduce((s, r) => s + r * 2, 0) + gap * (items.length - 1) + 20;
  let x = 10;
  const centres = radii.map((r) => {
    const cx = x + r;
    x += r * 2 + gap;
    return cx;
  });
  const base = R * 2 + 10;
  return (
    <svg viewBox={`0 0 ${width} ${base + 62}`} className="mx-auto w-full max-w-[440px]" role="img" aria-label={items.map((i) => `${i.label}: ${i.display}`).join("; ")}>
      {items.map((item, i) => (
        <g key={item.label}>
          <circle className="m-pop" cx={centres[i]} cy={base - radii[i]} r={radii[i]} fill={i === 0 ? SOFT : DEEP} stroke={i === 0 ? "#c9d1c0" : DEEP} strokeWidth={1.5} style={delay(i * 300)} />
          <text x={centres[i]} y={base + 30} textAnchor="middle" fontSize="22" fill={INK} fontFamily="var(--font-display), sans-serif">{item.display}</text>
          <text x={centres[i]} y={base + 54} textAnchor="middle" fontSize="15" fill={CAPTION}>{item.label}</text>
        </g>
      ))}
    </svg>
  );
}

/** One source box branching to several outcomes: a tree on phones, a bus line on wider screens. */
function Flow({ from, to, foot }: Extract<FigureChart, { kind: "flow" }>) {
  const line = "#c9d1c0";
  return (
    <div>
      <div className="m-fade mx-auto max-w-md rounded-[10px] border border-[#0b1f10]/15 bg-[#ffffff] px-5 py-4 text-center">
        <p className="font-display text-[19px] leading-snug text-[#0b1f10]">{from.title}</p>
        {from.note && <p className="mt-1 text-[13px] leading-5 text-[#5a6156]">{from.note}</p>}
      </div>
      <div className="mx-auto h-6 w-px" style={{ background: line }} aria-hidden="true" />
      <ul className="relative ml-4 space-y-3 border-l pl-5 sm:ml-0 sm:grid sm:[grid-template-columns:repeat(var(--n),minmax(0,1fr))] sm:gap-3 sm:space-y-0 sm:border-l-0 sm:pl-0 sm:pt-6 sm:before:absolute sm:before:left-[var(--edge)] sm:before:right-[var(--edge)] sm:before:top-0 sm:before:h-px sm:before:bg-[#c9d1c0]" style={{ borderColor: line, "--n": to.length, "--edge": `calc((100% - ${(to.length - 1) * 12}px) / ${to.length * 2})` } as CSSProperties}>
        {to.map((item, i) => (
          <li
            key={item.label}
            className="m-fade relative rounded-[10px] bg-[#f4f6ef] px-4 py-3 before:absolute before:-left-5 before:top-1/2 before:h-px before:w-5 before:bg-[#c9d1c0] sm:text-center sm:before:-top-6 sm:before:left-1/2 sm:before:h-6 sm:before:w-px"
            style={delay(300 + i * 120)}
          >
            <p className="text-[15px] font-medium leading-5 text-[#0b1f10]">{item.label}</p>
            {item.note && <p className="mt-1 text-[13px] leading-5 text-[#5a6156]">{item.note}</p>}
          </li>
        ))}
      </ul>
      {foot && <p className="mt-5 text-center text-[15px] leading-6 text-[#2f3a2f]">{foot}</p>}
    </div>
  );
}

function Chart({ chart }: { chart: FigureChart }) {
  switch (chart.kind) {
    case "share-bands":
      return <ShareBands {...chart} />;
    case "waffle":
      return <Waffle {...chart} />;
    case "compare":
      return <Compare {...chart} />;
    case "bars":
      return <Bars {...chart} />;
    case "circles":
      return <Circles {...chart} />;
    case "flow":
      return <Flow {...chart} />;
  }
}

const NUMBER_CELL = /^[~≈]?\s*(about\s+)?[-+$£€]?\s*(CNY\s*)?[\d.,]+\s*(%|×|x|yrs?|years)?$/i;

/** Up to three columns fit a phone when headings may wrap; wider tables keep a minimum width and scroll. */
export function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  // A column lines up as numbers only when every cell in it is a number, so one row never drifts from the rest.
  const num = headers.map((_, i) => i > 0 && rows.every((r) => NUMBER_CELL.test(String(r[i] ?? "").replace(/\*\*/g, "").trim())));
  return (
    <div className="jt-wrap">
      <table className={headers.length > 3 ? "jt jt-band min-w-[520px]" : "jt jt-band [&_thead_th]:whitespace-normal"}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} scope="col" className={num[i] ? "num" : undefined}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row"><InlineMarkdown>{cell}</InlineMarkdown></th>
                ) : (
                  <td key={c} className={num[c] ? "num" : undefined}><InlineMarkdown>{cell}</InlineMarkdown></td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Numbered figure: label, title, one-line takeaway, chart/table switch, source line. */
export function Figure({ n, title, takeaway, chart, table, source }: { n: number; title: string; takeaway?: string; chart: FigureChart; table: { headers: string[]; rows: string[][] }; source: string }): ReactNode {
  const id = `fig-${n}`;
  return (
    <figure id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 !mt-10 border-t border-[#0b1f10] pt-5">
      <p className="text-[13px] font-medium text-[#2e7d3c]">Fig {n}</p>
      <p id={`${id}-title`} className="mt-1 font-display text-[22px] leading-tight text-[#0b1f10] sm:text-[24px]">{title}</p>
      {takeaway && <p className="mt-2 text-[16px] leading-7 text-[#4a544a]">{takeaway}</p>}
      <FigureSwitch label={title} chart={<Chart chart={chart} />} table={<DataTable {...table} />} />
      <figcaption className="mt-4 text-sm leading-6 text-white/63"><InlineMarkdown>{source}</InlineMarkdown></figcaption>
    </figure>
  );
}
