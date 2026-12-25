"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/system/Icon";
import { pkToday, shortDate } from "@/lib/utils";

/* Our own date picker, so it looks the same on every phone and computer. The month opens under the
   field, inside the form. Values are plain dates, YYYY-MM-DD. */

const iso = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);
const longDay = (day: string) => new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));

export function DateField({ label, value, onChange, min, max, clearable = false, placeholder = "Choose a day" }: { label: string; value: string; onChange: (day: string) => void; min?: string; max?: string; clearable?: boolean; placeholder?: string }) {
  const id = useId();
  const today = pkToday();
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState((value || today).slice(0, 7));
  const [y, m] = month.split("-").map(Number);
  const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = Array.from({ length: new Date(Date.UTC(y, m, 0)).getUTCDate() }, (_, i) => iso(y, m - 1, i + 1));
  const move = (by: number) => setMonth(iso(y, m - 1 + by, 1).slice(0, 7));
  return (
    <div
      className="jd-f"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          setOpen(false);
          document.getElementById(id)?.focus();
        }
      }}
    >
      <span className="lb" id={`${id}-l`}>{label}</span>
      <button id={id} type="button" className="jd-field flex items-center justify-between gap-2 text-left" aria-expanded={open} aria-labelledby={`${id}-l ${id}`} onClick={() => { setMonth((value || today).slice(0, 7)); setOpen((o) => !o); }}>
        <span className={value ? "" : "text-[#5a6156]"}>{value ? shortDate(value) : placeholder}</span>
        <Icon name="clock" size={18} className="text-[#5a6156]" />
      </button>
      {open ? (
        <div className="jd-cal" data-pop>
          <div>
            <button type="button" className="jd-x" aria-label="Month before" disabled={Boolean(min && iso(y, m - 1, 0) < min)} onClick={() => move(-1)}><Icon name="chevronRight" size={18} className="rotate-180" /></button>
            <span aria-live="polite">{new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`))}</span>
            <button type="button" className="jd-x" aria-label="Month after" disabled={Boolean(max && iso(y, m, 1) > max)} onClick={() => move(1)}><Icon name="chevronRight" size={18} /></button>
          </div>
          <div className="days">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <small key={d} aria-hidden="true">{d}</small>)}
            {days.map((day, i) => (
              <button key={day} type="button" style={i === 0 ? { gridColumnStart: lead + 1 } : undefined} aria-label={longDay(day)} aria-pressed={day === value} data-today={day === today || undefined} disabled={Boolean((min && day < min) || (max && day > max))} onClick={() => { onChange(day); setOpen(false); document.getElementById(id)?.focus(); }}>
                {i + 1}
              </button>
            ))}
          </div>
          {clearable && value ? <button type="button" className="jd-link px-2" onClick={() => { onChange(""); setOpen(false); }}>No date</button> : null}
        </div>
      ) : null}
    </div>
  );
}
