/* Drawn interface for the homepage (rule, 19 Dec 2026: no photos or real website screenshots there). */
import { DocumentText, TickCircle } from "@/components/glyphs";
import { ic } from "./ui";

export function GuideArt({ i }: { i: number }) {
  const bg = ["#143c1f", "#d3dfc3", "#a6e22e"][i];
  return (
    <svg viewBox="0 0 360 240" className="h-full w-full" aria-hidden="true">
      <rect width="360" height="240" fill={bg} />
      {i === 0 && [["Website", 40], ["SEO", 92], ["App", 144], ["Partnership", 196]].map(([t, y], k) => (
        <g key={t} transform={`translate(70 ${Number(y) - 18})`}>
          <rect width="220" height="42" rx="13" fill={k === 3 ? "#a6e22e" : "#24592f"} />
          <circle cx="24" cy="21" r="7" fill="none" stroke={k === 3 ? "#0b1f10" : "#86a786"} strokeWidth="2" />{k === 3 && <circle cx="24" cy="21" r="3" fill="#0b1f10" />}
          <text x="44" y="27" fontSize="16" fill={k === 3 ? "#0b1f10" : "#f4f7ee"}>{t}</text>
        </g>
      ))}
      {i === 1 && <g transform="translate(62 36)">
        <rect width="236" height="240" rx="20" fill="#fff" />
        <text x="22" y="38" fontSize="17" fill="#0b1f10">This month</text>
        {Array.from({ length: 20 }, (_, k) => <rect key={k} x={22 + (k % 5) * 39} y={54 + Math.floor(k / 5) * 37} width="33" height="31" rx="9" fill={[1, 5, 8, 12, 14, 17].includes(k) ? "#2e7d3c" : k === 9 ? "#a6e22e" : "#e9eee0"} />)}
      </g>}
      {i === 2 && <g transform="translate(50 46)">
        <rect width="260" height="46" rx="23" fill="#fff" />
        <circle cx="26" cy="22" r="7" fill="none" stroke="#143c1f" strokeWidth="2" /><path d="m31 27 5 5" stroke="#143c1f" strokeWidth="2" strokeLinecap="round" />
        <text x="46" y="29" fontSize="16" fill="#0b1f10">near me, open now</text>
        {[0, 1].map((k) => <g key={k} transform={`translate(0 ${60 + k * 70})`}><rect width="260" height="60" rx="16" fill={k ? "#cdea90" : "#143c1f"} /><rect x="18" y="18" width="104" height="9" rx="4" fill={k ? "#8dbb3a" : "#f4f7ee"} /><rect x="18" y="35" width="68" height="7" rx="3" fill={k ? "#8dbb3a" : "#86a786"} />{!k && <><rect x="174" y="14" width="68" height="32" rx="16" fill="#a6e22e" /><text x="208" y="35" fontSize="14" textAnchor="middle" fill="#0b1f10">Book</text></>}</g>)}
      </g>}
    </svg>
  );
}

export function TermsArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center p-6">
      <div className="w-full max-w-[21rem] rounded-[24px] bg-[#f4f7ee] p-6 text-[#0b1f10]">
        <p className="text-[24px] leading-[1.25]">Partnership terms</p>
        <ul className="mt-5 grid gap-2 text-[16px]">
          {["Our rate agreed", "Eligible revenue defined", "Monthly statement, 7 days to check", "Review every quarter"].map((t) => (
            <li key={t} className="flex items-center gap-3 rounded-[12px] bg-[#fff] px-4 py-3"><TickCircle size={20} {...ic} className="shrink-0 text-[#2e7d3c]" />{t}</li>
          ))}
        </ul>
        <p className="mt-5 flex items-center gap-3 border-t border-dashed border-[#b9cbb4] pt-4 text-[15px] text-[#3f4a3f]"><span className="grid size-9 shrink-0 place-content-center rounded-[12px] bg-[#a6e22e] text-[#143c1f]"><DocumentText size={20} {...ic} /></span>Agreed in writing before work starts</p>
      </div>
    </div>
  );
}
