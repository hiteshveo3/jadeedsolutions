"use client";

import { useState } from "react";
import { giCompare } from "@/lib/go-independent";

/* Desktop: one aligned matrix. Phones: Go Independent beside ONE alternative at a time,
   chosen with a two-option switch, so nobody reads three long cards or scrolls sideways. */
export function CompareMatrix() {
  const [other, setOther] = useState<1 | 2>(1);
  const { columns, rows } = giCompare;

  return (
    <div>
      {/* Phone and tablet */}
      <div className="lg:hidden">
        <div role="group" aria-label="Compare Go Independent with" className="grid grid-cols-2 gap-1 rounded-[8px] bg-[#e3ead9] p-1">
          {([1, 2] as const).map((i) => (
            <button
              key={i}
              type="button"
              aria-pressed={other === i}
              onClick={() => setOther(i)}
              className={`min-h-[44px] rounded-[6px] px-2 text-[14px] font-semibold transition-colors ${other === i ? "bg-[#ffffff] text-[#111827]" : "text-[#5b6270]"}`}
            >
              vs {columns[i]}
            </button>
          ))}
        </div>
        <table className="mt-4 w-full table-fixed overflow-hidden rounded-[8px] bg-[#ffffff] text-left text-[14px]">
          <caption className="sr-only">Go Independent compared with {columns[other]}</caption>
          <thead>
            <tr>
              <th scope="col" className="w-1/2 bg-[#9fe870] px-3 py-3 text-[14px] font-bold">
                {columns[0]}
              </th>
              <th scope="col" className="w-1/2 bg-[#e3ead9] px-3 py-3 text-[14px] font-semibold">
                {columns[other]}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-[#e5e9e1] align-top">
                <td className="px-3 pb-3 pt-2.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5b6270]">{r.label}</span>
                  <span className="mt-1 block font-semibold leading-snug">{r.values[0]}</span>
                </td>
                <td className="bg-[#f9fbf7] px-3 pb-3 pt-2.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-transparent" aria-hidden="true">
                    {r.label}
                  </span>
                  <span className="mt-1 block leading-snug text-[#374151]">{r.values[other]}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Desktop */}
      <table className="hidden w-full table-fixed overflow-hidden rounded-[8px] bg-[#ffffff] text-left lg:table">
        <caption className="sr-only">Go Independent compared with trade platforms and a conventional agency</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[22%] px-6 py-4">
              <span className="sr-only">Compared on</span>
            </th>
            <th scope="col" className="bg-[#9fe870] px-6 py-4 text-[16px] font-bold">
              {columns[0]}
            </th>
            <th scope="col" className="bg-[#e3ead9] px-6 py-4 text-[16px] font-semibold">
              {columns[1]}
            </th>
            <th scope="col" className="bg-[#e3ead9] px-6 py-4 text-[16px] font-semibold">
              {columns[2]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-[#e5e9e1]">
              <th scope="row" className="px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5b6270]">
                {r.label}
              </th>
              <td className="bg-[#f1f8ea] px-6 py-4 text-[15px] font-semibold">{r.values[0]}</td>
              <td className="px-6 py-4 text-[15px] text-[#374151]">{r.values[1]}</td>
              <td className="px-6 py-4 text-[15px] text-[#374151]">{r.values[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
