import { Call, Location, SearchNormal1, TickCircle } from "@/components/glyphs";

/* Lightweight, explanatory previews of what a partner gets. Everything shown is example
   content for an imaginary business ("Your Name Joinery"), labelled as an example: no real
   customers, reviews, bookings or revenue. */

const ink = "#111827";

export function ExampleTag() {
  return (
    <span className="absolute right-3 top-3 z-10 rounded-full bg-[#ffffff] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5b6270] ring-1 ring-[#e5e9e1]">
      Example
    </span>
  );
}

/** Website: a desktop browser with a phone overlapping it. */
export function WebsiteVisual() {
  return (
    <div className="relative h-full min-h-[260px] overflow-hidden rounded-[8px] bg-[#eef3e8] p-4 sm:p-6" aria-hidden="true">
      <ExampleTag />
      <div className="relative mx-auto max-w-[520px] overflow-hidden rounded-[8px] bg-[#ffffff] ring-1 ring-[#e5e9e1]">
        <div className="flex items-center gap-1.5 border-b border-[#e5e9e1] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#e5e9e1]" />
          <span className="h-2 w-2 rounded-full bg-[#e5e9e1]" />
          <span className="h-2 w-2 rounded-full bg-[#e5e9e1]" />
          <span className="ml-2 truncate rounded-[4px] bg-[#f6f6f4] px-2 py-0.5 text-[10px] text-[#5b6270]">yournamejoinery.co.uk</span>
        </div>
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="text-[11px] font-bold tracking-tight">Your Name Joinery</span>
          <span className="hidden gap-3 text-[9px] text-[#5b6270] sm:flex">
            <span>Kitchens</span>
            <span>Wardrobes</span>
            <span>Projects</span>
            <span>Areas</span>
          </span>
        </div>
        <div className="grid grid-cols-5 gap-3 px-4 pb-4">
          <div className="col-span-3 flex flex-col justify-center">
            <p className="text-[15px] font-bold leading-tight sm:text-[17px]">Bespoke kitchens and fitted furniture in South London</p>
            <span className="mt-3 inline-flex w-fit rounded-[4px] bg-[#9fe870] px-2.5 py-1.5 text-[9px] font-bold">Request a quote</span>
          </div>
          <div className="col-span-2 aspect-[4/3] rounded-[6px] bg-[linear-gradient(160deg,#c9a27a,#8a6545)]" />
        </div>
        <div className="grid grid-cols-4 gap-2 border-t border-[#e5e9e1] px-4 py-3">
          {["#d8c3a5", "#b8936d", "#e6dccb", "#a27b58"].map((c) => (
            <span key={c} className="aspect-square rounded-[4px]" style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="absolute bottom-3 right-4 w-[92px] overflow-hidden rounded-[12px] bg-[#ffffff] ring-[3px] ring-[#111827] sm:bottom-5 sm:right-6 sm:w-[108px]">
        <div className="px-2 pb-2 pt-3">
          <span className="block text-[7px] font-bold">Your Name Joinery</span>
          <span className="mt-2 block aspect-[4/3] rounded-[4px] bg-[linear-gradient(160deg,#c9a27a,#8a6545)]" />
          <span className="mt-2 block text-[8px] font-bold leading-tight">Fitted wardrobes in Sutton</span>
          <span className="mt-2 flex items-center justify-center gap-1 rounded-[4px] bg-[#9fe870] py-1 text-[7px] font-bold">
            <Call size={8} variant="Linear" color={ink} /> Call now
          </span>
        </div>
      </div>
    </div>
  );
}

/** Discovery: a local search result and the areas covered. */
export function DiscoveryVisual() {
  const areas = ["Croydon", "Sutton", "Bromley", "Merton"];
  return (
    <div className="relative overflow-hidden rounded-[8px] bg-[#eef3e8] p-4 pt-10" aria-hidden="true">
      <ExampleTag />
      <div className="flex items-center gap-2 rounded-full bg-[#ffffff] px-3 py-2 text-[11px] text-[#5b6270] ring-1 ring-[#e5e9e1]">
        <SearchNormal1 size={13} variant="Linear" color="#5b6270" /> fitted wardrobes near me
      </div>
      <div className="mt-3 rounded-[8px] bg-[#ffffff] p-3 ring-1 ring-[#e5e9e1]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[12px] font-bold">Your Name Joinery</p>
            <p className="text-[10px] text-[#5b6270]">Joiner · Open today · Croydon</p>
          </div>
          <span className="rounded-[4px] bg-[#9fe870] px-2 py-1 text-[9px] font-bold">Website</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {areas.map((a) => (
            <span key={a} className="inline-flex items-center gap-1 rounded-full bg-[#f6f6f4] px-2 py-0.5 text-[10px]">
              <Location size={10} variant="Linear" color={ink} />
              {a}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Systems: an enquiry pipeline from first message to paid invoice. */
export function PipelineVisual() {
  const cols = [
    { name: "New", items: ["Kitchen refit · SE19"] },
    { name: "Quoted", items: ["Alcove units · SM1"] },
    { name: "Booked", items: ["Wardrobes · CR0"] },
    { name: "Paid", items: ["Staircase · BR1"] },
  ];
  return (
    <div className="relative overflow-hidden rounded-[8px] bg-[#eef3e8] p-4" aria-hidden="true">
      <ExampleTag />
      <div className="grid grid-cols-4 gap-1.5 pt-5">
        {cols.map((c, i) => (
          <div key={c.name} className="rounded-[6px] bg-[#f6f6f4] p-1.5">
            <p className="flex items-center gap-1 px-0.5 text-[9px] font-bold uppercase tracking-[0.08em]">
              <span className={`h-1.5 w-1.5 rounded-full ${i === 3 ? "bg-[#4fa83a]" : "bg-[#111827]"}`} />
              {c.name}
            </p>
            {c.items.map((it) => (
              <div key={it} className="mt-1.5 rounded-[4px] bg-[#ffffff] p-1.5 text-[9px] leading-tight ring-1 ring-[#e5e9e1]">
                {it}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between rounded-[6px] bg-[#ffffff] px-3 py-2 text-[10px] ring-1 ring-[#e5e9e1]">
        <span className="text-[#5b6270]">Eligible invoice logged</span>
        <span className="font-bold">Fee shown in your dashboard</span>
      </div>
    </div>
  );
}

/** Brand: monogram, wordmark, colours and a quote template. */
export function BrandVisual() {
  return (
    <div className="relative flex gap-3 overflow-hidden rounded-[8px] bg-[#eef3e8] p-4 pt-10" aria-hidden="true">
      <ExampleTag />
      <div className="flex flex-col gap-2">
        <span className="grid h-14 w-14 place-items-center rounded-[8px] bg-[#2f3a2c] text-[18px] font-bold text-[#f1e6d2]">YN</span>
        <div className="flex gap-1">
          {["#2f3a2c", "#c9a27a", "#f1e6d2"].map((c) => (
            <span key={c} className="h-4 w-4 rounded-[3px] ring-1 ring-[#e5e9e1]" style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="flex-1 rounded-[6px] bg-[#ffffff] p-2.5 ring-1 ring-[#e5e9e1]">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold">Your Name Joinery</span>
          <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-[#5b6270]">Quote</span>
        </div>
        <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-[#e5e9e1]" />
        <span className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-[#e5e9e1]" />
        <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-[#e5e9e1]" />
        <span className="mt-2.5 block h-1.5 w-1/3 rounded-full bg-[#2f3a2c]" />
      </div>
    </div>
  );
}

/** Reputation: a review request after a finished job, and room for project photos. */
export function ReputationVisual() {
  return (
    <div className="relative overflow-hidden rounded-[8px] bg-[#eef3e8] p-4" aria-hidden="true">
      <ExampleTag />
      <div className="grid grid-cols-3 gap-1.5 pt-5">
        {["Your project", "Your project", "Your project"].map((t, i) => (
          <span key={i} className="grid aspect-square place-items-center rounded-[4px] border border-dashed border-[#9ca3af] text-center text-[8px] leading-tight text-[#5b6270]">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-2.5 rounded-[8px] rounded-bl-[2px] bg-[#ffffff] p-2.5 text-[10px] leading-snug ring-1 ring-[#e5e9e1]">
        Thanks for choosing us for your wardrobes. Would you leave us a short review?
      </div>
    </div>
  );
}

/** Growth: what a quarterly review covers. */
export function GrowthVisual() {
  const rows = ["What brought paid work", "What to change", "Where to grow next"];
  return (
    <div className="relative overflow-hidden rounded-[8px] bg-[#eef3e8] p-4" aria-hidden="true">
      <ExampleTag />
      <div className="flex gap-1.5 pt-0.5">
        {["Q1", "Q2", "Q3", "Q4"].map((q, i) => (
          <span key={q} className={`rounded-[4px] px-2 py-0.5 text-[10px] font-bold ${i === 1 ? "bg-[#111827] text-[#9fe870]" : "bg-[#f6f6f4] text-[#5b6270]"}`}>
            {q}
          </span>
        ))}
      </div>
      <ul className="mt-3 space-y-1.5">
        {rows.map((r) => (
          <li key={r} className="flex items-center gap-2 rounded-[6px] bg-[#ffffff] px-2.5 py-2 text-[10px] font-semibold ring-1 ring-[#e5e9e1]">
            <TickCircle size={13} variant="Linear" color={ink} />
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
