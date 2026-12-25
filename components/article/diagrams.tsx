/**
 * Article diagrams, written in the article's Markdown as fenced blocks (```chain, ```stages …).
 * The words inside each block are the author's own; these components only lay them out.
 * Everything is real HTML text (lists, tables), so it reads the same to screen readers and search engines.
 * No invented numbers: a figure only shows values the article states, or arithmetic on them (labelled).
 */
import type { ReactNode } from "react";
import s from "./article.module.css";
import { RevenueCalculator } from "./RevenueCalculator";

/** **bold**, *italic* and nothing else. */
export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(m[1] ? <strong key={k++}>{m[1]}</strong> : <em key={k++}>{m[2]}</em>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const lines = (src: string) => src.split("\n").map((l) => l.trim()).filter(Boolean);
const cols = (line: string) => line.split("|").map((c) => c.trim());
const two = (n: number) => String(n).padStart(2, "0");

/** A sequence of steps. "loop" marks a cycle that starts again. */
function Chain({ src, loop }: { src: string; loop?: boolean }) {
  const steps = lines(src);
  return (
    <div className={s.diagram}>
      <ol className={s.chain} data-loop={loop ? "true" : undefined}>
        {steps.map((step, i) => (
          <li key={i}>
            <span className={s.chainNum} aria-hidden="true">{two(i + 1)}</span>
            <span>{inline(step)}</span>
          </li>
        ))}
      </ol>
      {loop && <p className={s.loopNote}><span aria-hidden="true">↻</span> Then the cycle repeats</p>}
    </div>
  );
}

/** Numbered stages with a short description each ("Stage 3: Discovery | They see: …"). */
function Stages({ src }: { src: string }) {
  return (
    <div className={s.diagram}>
      <ol className={s.stages}>
        {lines(src).map((line, i) => {
          const [label, text] = cols(line);
          const m = label.match(/^(\w+)\s+(\d+):\s*(.*)$/);
          return (
            <li key={i}>
              <span className={s.stageNum} aria-hidden="true">{m ? m[2] : i + 1}</span>
              <span className={s.stageBody}>
                <span className={s.stageTitle}>
                  {m ? <><span className={s.srOnly}>{m[1]} {m[2]}: </span>{m[3]}</> : label}
                </span>
                {text && <span className={s.stageText}>{inline(text)}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Factors that multiply: "Name | what it means" lines, then "> lead text" and "= A × B = C" (the formula). */
function Factors({ src }: { src: string }) {
  const all = lines(src);
  const items = all.filter((l) => !/^[=>]/.test(l)).map(cols);
  const formula = all.find((l) => l.startsWith("="))?.slice(1).trim();
  const lead = all.find((l) => l.startsWith(">"))?.slice(1).trim();
  return (
    <div className={s.diagram}>
      <dl className={s.factors}>
        {items.map(([name, text], i) => (
          <div key={i} className={s.factor}>
            <dt>{name}</dt>
            {text && <dd>{inline(text)}</dd>}
          </div>
        ))}
      </dl>
      {formula && (
        <p className={s.factorsFoot}>
          {lead && <span className={s.factorsLead}>{lead} </span>}
          <Formula text={formula} />
        </p>
      )}
    </div>
  );
}

/** "A × B × C = D" as terms, operators and a highlighted result. */
function Formula({ text }: { text: string }) {
  const [left, right] = text.split("=").map((t) => t.trim());
  const terms = left.split("×").map((t) => t.trim());
  return (
    <span className={s.formula}>
      {terms.map((t, i) => (
        <span key={i} className={s.formulaPart}>
          {i > 0 && <span className={s.op} aria-label="times">×</span>}
          <span className={s.term}>{t}</span>
        </span>
      ))}
      {right && (
        <span className={s.formulaPart}>
          <span className={s.op} aria-label="equals">=</span>
          <span className={s.result}>{right}</span>
        </span>
      )}
    </span>
  );
}

function Equation({ src }: { src: string }) {
  return (
    <div className={s.diagram}>
      <p className={s.equation}><Formula text={lines(src)[0]} /></p>
    </div>
  );
}

/** Ordered levels ("Level 1 | Attention | impressions, reach, clicks."), with an "axis:" label. */
function Levels({ src }: { src: string }) {
  const all = lines(src);
  const axis = all.find((l) => l.startsWith("axis:"))?.slice(5).trim();
  const rows = all.filter((l) => !l.startsWith("axis:")).map(cols);
  return (
    <div className={s.diagram}>
      <ol className={s.levels}>
        {rows.map(([level, name, items], i) => (
          <li key={i}>
            <span className={s.levelDots} aria-hidden="true">
              {rows.map((_, d) => <i key={d} data-on={d <= i ? "true" : undefined} />)}
            </span>
            <span className={s.levelLabel}>{level}</span>
            <span className={s.levelName}>{name}</span>
            {items && <span className={s.levelItems}>{inline(items)}</span>}
          </li>
        ))}
      </ol>
      {axis && <p className={s.axis}>{axis} <span aria-hidden="true">↓</span></p>}
    </div>
  );
}

/** A short roadmap: "Days 1–30 | Foundation | what happens". */
function Phases({ src }: { src: string }) {
  const rows = lines(src).map(cols);
  return (
    <div className={s.diagram}>
      <ol className={s.phases}>
        {rows.map(([when, name, text], i) => (
          <li key={i}>
            <span className={s.phaseWhen}>{when}</span>
            <span className={s.phaseName}>{name}</span>
            <span className={s.phaseText}>{inline(text ?? "")}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Two campaigns side by side, plus the spend and cost per customer worked out from the article's figures. */
function Campaigns({ src }: { src: string }) {
  const all = lines(src);
  const cur = all.find((l) => l.startsWith("currency:"))?.slice(9).trim() ?? "$";
  const rows = all.filter((l) => !l.startsWith("currency:")).map(cols);
  const data = rows.map(([name, cpc, clicks, leads, customers]) => {
    const spend = Number(cpc) * Number(clicks);
    return { name, cpc: Number(cpc), clicks: Number(clicks), leads: Number(leads), customers: Number(customers), spend, cpcust: spend / Number(customers) };
  });
  const best = data.reduce((a, b) => (b.cpcust < a.cpcust ? b : a), data[0]);
  const money = (n: number) => `${cur}${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  const rowsOut: [string, (d: (typeof data)[number]) => string, boolean?][] = [
    ["Cost per click", (d) => money(d.cpc)],
    ["Clicks", (d) => String(d.clicks)],
    ["Leads", (d) => String(d.leads)],
    ["Customers", (d) => String(d.customers)],
    ["Spend (CPC × clicks)", (d) => money(d.spend), true],
    ["Cost per customer (spend ÷ customers)", (d) => money(d.cpcust), true],
  ];
  return (
    <div className={s.diagram}>
      <div className={s.tableWrap}>
        <table className={s.compare}>
          <thead>
            <tr>
              <td />
              {data.map((d) => <th key={d.name} scope="col" data-best={d === best ? "true" : undefined}>{d.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {rowsOut.map(([label, get, calc]) => (
              <tr key={label} data-calc={calc ? "true" : undefined}>
                <th scope="row">{label}</th>
                {data.map((d) => <td key={d.name} className="num" data-best={d === best ? "true" : undefined}>{get(d)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.diagramNote}>The last two rows are worked out from the article&rsquo;s own figures.</p>
    </div>
  );
}

function Checklist({ src }: { src: string }) {
  return (
    <ul className={s.checklist}>
      {lines(src).map((l, i) => <li key={i}>{inline(l)}</li>)}
    </ul>
  );
}

export const DIAGRAMS = ["chain", "loop", "stages", "factors", "equation", "levels", "phases", "campaigns", "checklist", "calculator"] as const;
export type DiagramKind = (typeof DIAGRAMS)[number];
export const isDiagram = (lang: string): lang is DiagramKind => (DIAGRAMS as readonly string[]).includes(lang);

export function Diagram({ kind, src }: { kind: DiagramKind; src: string }) {
  switch (kind) {
    case "chain": return <Chain src={src} />;
    case "loop": return <Chain src={src} loop />;
    case "stages": return <Stages src={src} />;
    case "factors": return <Factors src={src} />;
    case "equation": return <Equation src={src} />;
    case "levels": return <Levels src={src} />;
    case "phases": return <Phases src={src} />;
    case "campaigns": return <Campaigns src={src} />;
    case "checklist": return <Checklist src={src} />;
    case "calculator": return <RevenueCalculator />;
  }
}
