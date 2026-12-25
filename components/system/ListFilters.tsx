"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Icon } from "@/components/system/Icon";
import { Select, field } from "@/components/system/ui";
import { cn } from "@/lib/utils";

/* Search box, chip groups and menus that keep a dashboard list's filters in the URL (from
   Jadeed Marketing), so a filtered view can be bookmarked or shared and the server renders it. */

export type ChipGroup = { param: string; label: string; options: { value: string; label: string; count?: number }[] };
export type MenuFilter = { param: string; label: string; options: { value: string; label: string }[] };

export function ListFilters({ search, chips = [], menus = [] }: { search?: string; chips?: ChipGroup[]; menus?: MenuFilter[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const timer = useRef<number | undefined>(undefined);

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    // A changed filter closes the side panel: the open record may no longer be in the list.
    next.delete("lead");
    next.delete("open");
    start(() => router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false }));
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div className={cn("space-y-3", pending && "opacity-70")}>
      {search || menus.length ? (
        <div className="flex flex-wrap gap-2.5">
          {search ? (
            <div className="relative min-w-[240px] flex-1">
              <label className="sr-only" htmlFor="list-search">{search}</label>
              <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6156]" />
              <input
                id="list-search"
                type="text"
                value={query}
                onChange={(event) => {
                  const value = event.target.value;
                  setQuery(value);
                  window.clearTimeout(timer.current);
                  timer.current = window.setTimeout(() => update({ q: value.trim() }), 300);
                }}
                placeholder={search}
                className={cn(field, "!pl-11 !pr-12")}
              />
              {query ? (
                <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); update({ q: "" }); }} className="jd-x absolute right-0.5 top-0.5">
                  <Icon name="x" size={18} />
                </button>
              ) : null}
            </div>
          ) : null}
          {menus.map((menu) => (
            <div key={menu.param} className="min-w-[150px] flex-1 sm:max-w-[200px]">
              <Select label={menu.label} hideLabel value={params.get(menu.param) ?? ""} options={[{ value: "", label: `${menu.label}: all` }, ...menu.options]} onChange={(value) => update({ [menu.param]: value })} />
            </div>
          ))}
        </div>
      ) : null}
      {chips.map((group) => {
        const current = params.get(group.param) ?? "";
        return (
          <div key={group.param} role="group" aria-label={group.label} className="jd-chips">
            {[{ value: "", label: "All" }, ...group.options].map((option) => (
              <button key={option.value || "all"} type="button" aria-pressed={current === option.value} onClick={() => update({ [group.param]: option.value })}>
                {option.label}
                {"count" in option && typeof option.count === "number" ? <em>{option.count}</em> : null}
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}
