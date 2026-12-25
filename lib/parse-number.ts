/** Accepts "1,000", "1 000", "2.5" and "2,5". Returns null for anything that is not a number. */
export function parseNumber(raw: string, unit: "%" | "money" | "count"): number | null {
  const t = raw.trim().replace(/\s/g, "");
  if (!t) return null;
  let norm = t;
  if (unit === "%") norm = t.replace(",", ".");
  else if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) norm = t.replace(/,/g, "");
  else norm = t.replace(",", ".");
  if (!/^\d*\.?\d+$/.test(norm)) return null;
  return Number(norm);
}
