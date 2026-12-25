/** A return path from the address bar, made safe: a dashboard path without the /app prefix, or nothing.
    Never another site, never the sign-in page itself (that would loop). */
export function safeNext(raw: unknown): string | undefined {
  if (typeof raw !== "string" || raw.length > 400) return undefined;
  if (!/^\/(?!\/)/.test(raw) || /[\\\u0000-\u001f]/.test(raw)) return undefined;
  const path = raw.replace(/^\/app(?=\/|\?|$)/, "") || "/";
  if (!path.startsWith("/") || path.startsWith("//") || /^\/login(?:[/?#]|$)/.test(path)) return undefined;
  return path === "/" ? undefined : path;
}
