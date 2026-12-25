import type { ResultStatus } from "@/lib/system/types";

/** The shared record in four plain steps. "Lost" sits outside them. */
export const RESULT_STEPS: { key: string; label: string; statuses: ResultStatus[]; empty: string }[] = [
  { key: "new", label: "New", statuses: ["lead", "contacted"], empty: "No new customers waiting." },
  { key: "booked", label: "Booked", statuses: ["booked", "quoted"], empty: "No jobs booked or quoted right now." },
  { key: "done", label: "Done", statuses: ["completed"], empty: "No finished jobs waiting to be paid." },
  { key: "paid", label: "Paid", statuses: ["paid"], empty: "No paid jobs yet." },
];
