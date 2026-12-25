"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { setLeadStatus } from "@/app/app/(dash)/actions";
import { ScoreBadge } from "@/components/system/LeadViews";
import { Select } from "@/components/system/ui";
import { LEAD_STATUS_LABEL, type LeadStatus } from "@/lib/system/types";
import { cn } from "@/lib/utils";

/* The leads board (Jadeed Marketing's pipeline; Design Lab idea 099 A: a column per stage,
   one card per lead). Drag a card to another column on desktop, or use its "Move to" menu
   anywhere (phones, keyboards). */

export type PipelineCard = { id: string; name: string; detail: string; score: "A" | "B" | "C"; status: LeadStatus; age: string };

const COLUMNS = Object.keys(LEAD_STATUS_LABEL) as LeadStatus[];

export function PipelineBoard({ cards, base }: { cards: PipelineCard[]; base: string }) {
  const [items, setItems] = useState(cards);
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<LeadStatus | null>(null);
  const [error, setError] = useState("");
  const [, start] = useTransition();

  const move = (id: string, status: LeadStatus) => {
    const card = items.find((item) => item.id === id);
    if (!card || card.status === status) return;
    const previous = card.status;
    setItems((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
    setError("");
    start(async () => {
      const result = await setLeadStatus(id, status);
      if (!result.ok) {
        setItems((current) => current.map((item) => (item.id === id ? { ...item, status: previous } : item)));
        setError(result.error);
      }
    });
  };

  return (
    <>
      {error ? (
        <p role="alert" className="jd-say bad mb-3">
          {error}
        </p>
      ) : null}
      <div className="relative -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 lg:-mx-10 lg:scroll-px-10 lg:px-10">
        {COLUMNS.map((status) => {
          const column = items.filter((item) => item.status === status);
          return (
            <section
              key={status}
              aria-label={LEAD_STATUS_LABEL[status]}
              onDragOver={(event) => {
                event.preventDefault();
                setOver(status);
              }}
              onDragLeave={() => setOver((current) => (current === status ? null : current))}
              onDrop={(event) => {
                event.preventDefault();
                const id = event.dataTransfer.getData("text/plain");
                setOver(null);
                setDragging(null);
                if (id) move(id, status);
              }}
              className={cn("flex w-[17rem] shrink-0 snap-start flex-col rounded-[16px] p-2.5 transition-colors", over === status ? "bg-[#cbdcb9]" : "bg-[#e9eee1]")}
            >
              <h2 className="flex items-center justify-between px-1.5 pb-2.5 pt-1 text-[15px]">
                {LEAD_STATUS_LABEL[status]}
                <span className="text-[14px] font-normal text-[#4a544a]">{column.length}</span>
              </h2>
              <ul className="space-y-2">
                {column.map((card) => (
                  <li
                    key={card.id}
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", card.id);
                      event.dataTransfer.effectAllowed = "move";
                      setDragging(card.id);
                    }}
                    onDragEnd={() => setDragging(null)}
                    className={cn("cursor-grab rounded-[12px] bg-[#ffffff] p-3 active:cursor-grabbing", dragging === card.id && "opacity-50")}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="min-w-0 flex-1">
                        <Link href={`${base}/leads/${card.id}`} className="-my-3 block truncate py-3 text-[15px] font-medium hover:text-[#2e7d3c]">
                          {card.name}
                        </Link>
                        <p className="truncate text-[14px] text-[#5a6156]">{card.detail}</p>
                        <p className="mt-0.5 text-[13px] text-[#5a6156]">{card.age}</p>
                      </div>
                      <ScoreBadge score={card.score} />
                    </div>
                    <div className="mt-2.5">
                      <Select
                        label={`Move ${card.name} to`}
                        hideLabel
                        value={card.status}
                        options={COLUMNS.map((s) => ({ value: s, label: s === card.status ? `In ${LEAD_STATUS_LABEL[s]}` : `Move to ${LEAD_STATUS_LABEL[s]}` }))}
                        onChange={(next) => move(card.id, next)}
                        size="sm"
                      />
                    </div>
                  </li>
                ))}
                {column.length === 0 ? <li className="px-3 py-6 text-center text-[14px] text-[#4a544a]">None</li> : null}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
