/**
 * Article content helpers (shared by every long-form article).
 * - splitSections: cuts a Markdown article into its "## " sections, keeping the existing anchor ids
 *   ("## 12. Title" → id "section-12", "## Quick Summary" → id "quick-summary").
 * - countWords / readingMinutes: reading time from the real text, never a typed-in number.
 * - remarkSoftBreaks: a single line break in the source stays a line break on the page
 *   (the author writes "Stop asking… / Start asking…" on separate lines on purpose).
 * - rehypeTables: labels every cell with its column name (phones stack wide tables), marks number
 *   columns, makes the first cell of each row a row header and adds a bar to the last number column.
 */

export type MdSection = { id: string; num?: number; title: string; body: string };

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Splits Markdown on level-2 headings. Text before the first heading is the intro. */
export function splitSections(markdown: string): { intro: string; sections: MdSection[] } {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const sections: MdSection[] = [];
  const intro: string[] = [];
  let current: MdSection | null = null;
  let buf: string[] = [];
  let inFence = false;
  const flush = () => {
    if (current) {
      current.body = buf.join("\n").trim();
      sections.push(current);
    } else intro.push(...buf);
    buf = [];
  };
  for (const line of lines) {
    if (/^```/.test(line)) inFence = !inFence;
    const h = !inFence && line.match(/^##\s+(.+?)\s*$/);
    if (h) {
      flush();
      const numbered = h[1].match(/^(\d+)\.\s+(.*)$/);
      current = numbered
        ? { id: `section-${numbered[1]}`, num: Number(numbered[1]), title: numbered[2], body: "" }
        : { id: slugify(h[1]), title: h[1], body: "" };
      continue;
    }
    buf.push(line);
  }
  flush();
  return { intro: intro.join("\n").trim(), sections };
}

/** Plain words in Markdown or plain text (link targets, fences' "|" separators and syntax removed). */
export function countWords(text: string) {
  const plain = text
    .replace(/```[a-z-]*\n?/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[|*_#>`~=×→↓]/g, " ")
    .replace(/-{3,}/g, " ");
  return plain.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** 230 words a minute: a steady pace for practical, skimmable business writing. */
export const WORDS_PER_MINUTE = 230;
export function readingMinutes(words: number) {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/* ---------- remark: keep single line breaks ---------- */

type MdNode = { type: string; value?: string; children?: MdNode[] };

export function remarkSoftBreaks() {
  const walk = (node: MdNode) => {
    if (!node.children) return;
    const out: MdNode[] = [];
    for (const child of node.children) {
      if (child.type === "text" && child.value && child.value.includes("\n")) {
        child.value.split(/\n/).forEach((part, i) => {
          if (i > 0) out.push({ type: "break" });
          const text = i > 0 ? part.replace(/^\s+/, "") : part;
          if (text) out.push({ type: "text", value: text });
        });
      } else {
        walk(child);
        out.push(child);
      }
    }
    node.children = out;
  };
  return (tree: MdNode) => walk(tree);
}

/* ---------- rehype: smarter tables ---------- */

type HNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HNode[];
};

export function hastText(node: HNode | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(hastText).join("");
}

const els = (node: HNode | undefined, tag?: string) =>
  (node?.children ?? []).filter((c) => c.type === "element" && (!tag || c.tagName === tag));

const NUMERIC = /^[\s$£€]*[-+]?\d[\d,]*(\.\d+)?\s*%?$/;
const toNumber = (s: string) => parseFloat(s.replace(/[^\d.-]/g, ""));

export function rehypeTables() {
  const visit = (node: HNode) => {
    if (node.type === "element" && node.tagName === "table") enhance(node);
    (node.children ?? []).forEach(visit);
  };
  const enhance = (table: HNode) => {
    const headRow = els(els(table, "thead")[0], "tr")[0];
    const headers = els(headRow, "th").map((th) => hastText(th).trim());
    const rows = els(els(table, "tbody")[0], "tr");
    const cells = rows.map((tr) => els(tr).map((td) => hastText(td).trim()));
    const cols = headers.length;
    const numericCols = headers.map((_, c) => c > 0 && cells.length > 0 && cells.every((r) => NUMERIC.test(r[c] ?? "")));
    const lastNumeric = numericCols.lastIndexOf(true);
    const max = lastNumeric > 0 ? Math.max(...cells.map((r) => toNumber(r[lastNumeric] ?? "0"))) : 0;
    const longest = headers.map((_, c) => Math.max(headers[c].length, ...cells.map((r) => (r[c] ?? "").length)));
    const avg = longest.reduce((a, b) => a + b, 0) / Math.max(1, cols);
    // Wide text tables stack into labelled rows on phones; short or number tables keep their grid.
    const stack = cols >= 4 && avg > 12 && !numericCols.some(Boolean);
    table.properties = { ...table.properties, dataCols: String(cols), ...(stack ? { dataStack: "true" } : {}) };
    els(headRow, "th").forEach((th, c) => {
      th.properties = { ...th.properties, scope: "col", ...(numericCols[c] ? { className: ["num"] } : {}) };
    });
    rows.forEach((tr, r) => {
      els(tr).forEach((td, c) => {
        const props: Record<string, unknown> = { ...td.properties, dataLabel: headers[c] ?? "" };
        if (c === 0) {
          td.tagName = "th";
          props.scope = "row";
        }
        if (numericCols[c]) props.className = ["num"];
        if (c === lastNumeric && max > 0) props.dataBar = String(Math.round((toNumber(cells[r][c]) / max) * 1000) / 10);
        td.properties = props;
      });
    });
  };
  return (tree: HNode) => visit(tree);
}
