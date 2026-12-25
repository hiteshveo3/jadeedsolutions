/* Captions stay on one line, always (owner, 22 Dec 2026). A cue too long for the screen is shown as two or
   more short ones, one after the other, each for its share of the cue's time. */
export function splitLine(text: string, max: number): string[] {
  const count = Math.ceil(text.length / Math.max(12, max));
  if (count < 2) return [text];
  const words = text.split(" ");
  const parts: string[] = [];
  let rest = words;
  for (let left = count; left > 1; left--) {
    const whole = rest.join(" ").length, aim = whole / left;
    let best = 1, score = Infinity;
    for (let i = 1; i < rest.length; i++) {
      const len = rest.slice(0, i).join(" ").length;
      const s = Math.abs(len - aim) - (/[,.:;]$/.test(rest[i - 1]) ? 6 : 0) + (len > max ? 99 : 0) + (whole - len - 1 > max * (left - 1) ? 99 : 0);
      if (s < score) { score = s; best = i; }
    }
    parts.push(rest.slice(0, best).join(" "));
    rest = rest.slice(best);
  }
  const last = rest.join(" ");
  return last.length > max ? [...parts, ...splitLine(last, max - 1)] : [...parts, last];
}

export function lineAt(cue: { text: string; startTime: number; endTime: number } | undefined, t: number, max: number) {
  if (!cue) return "";
  const parts = splitLine(cue.text.replace(/\s+/g, " ").trim(), max);
  const total = parts.reduce((n, p) => n + p.length, 0);
  let at = cue.startTime;
  for (const p of parts) {
    at += (p.length / total) * (cue.endTime - cue.startTime);
    if (t < at) return p;
  }
  return parts[parts.length - 1];
}

/* How many letters fit in `width` px at `size` px (Satoshi 500 averages just over half its size). */
export const fits = (width: number, size: number) => Math.floor(width / (size * 0.54));
