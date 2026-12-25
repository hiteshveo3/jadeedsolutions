import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/* Jadeed AI's answers: paragraphs, "- " lists, **bold** and [links](/path). */

function inline(text: string, key: string, onNavigate?: () => void): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<b key={`${key}-${i++}`} className="font-medium text-[#0b1f10]">{m[1]}</b>);
    else if (m[3].startsWith("/")) out.push(<Link key={`${key}-${i++}`} href={m[3]} onClick={onNavigate} className="text-[#1f5a2c] underline decoration-[#2e7d3c]/40 underline-offset-[3px] hover:decoration-[#1f5a2c]">{m[2]}</Link>);
    else out.push(<a key={`${key}-${i++}`} href={m[3]} target="_blank" rel="noreferrer" className="text-[#1f5a2c] underline decoration-[#2e7d3c]/40 underline-offset-[3px]">{m[2]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** `caret` blinks after the last word while the reply is still being written. */
export function ChatText({ text, onNavigate, caret = false }: { text: string; onNavigate?: () => void; caret?: boolean }) {
  const blocks = text.trim().split(/\n{2,}/);
  const end = (last: boolean) => caret && last && <span aria-hidden="true" className="jai-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] rounded-full bg-[#2e7d3c]" />;
  return (
    <div className="space-y-3">
      {blocks.map((block, b) => {
        const lines = block.split("\n");
        if (lines.every((l) => /^\s*[-*•]\s+/.test(l))) {
          return (
            <ul key={b} className="space-y-1.5">
              {lines.map((l, i) => (
                <li key={i} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2e7d3c]" />
                  <span>{inline(l.replace(/^\s*[-*•]\s+/, ""), `${b}-${i}`, onNavigate)}{end(b === blocks.length - 1 && i === lines.length - 1)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={b}>
            {lines.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {inline(l, `${b}-${i}`, onNavigate)}
                {end(b === blocks.length - 1 && i === lines.length - 1)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
