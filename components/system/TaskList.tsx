"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { createTask, updateTask } from "@/app/app/(dash)/actions";
import { Icon } from "@/components/system/Icon";
import { DateField } from "@/components/system/DateField";
import { Sheet } from "@/components/system/Sheet";
import { ErrorText, Select } from "@/components/system/ui";
import { TASK_STATUS_LABEL, type Task, type TaskStatus } from "@/lib/system/types";
import { cn, pkToday } from "@/lib/utils";

/* Simple team tasks (from Jadeed Marketing; ClickUp-like, kept small): add, assign, due
   date, To do → Doing → Done. */

type Staff = { email: string; name: string };

const addDays = (date: string, days: number) => new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
const dueText = (due: string) => new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${due}T00:00:00Z`));

/** "New task" as a small button that opens the form in a sheet. */
export function NewTaskButton({ staff, leadId, main = false }: { staff: Staff[]; leadId?: string; main?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={main ? "jd-btn s" : "jd-link"} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Icon name="plus" size={18} />
        New task
      </button>
      {open ? (
        <Sheet title="New task" onClose={() => setOpen(false)}>
          <NewTaskForm staff={staff} leadId={leadId} onDone={() => setOpen(false)} />
        </Sheet>
      ) : null}
    </>
  );
}

function NewTaskForm({ staff, leadId, onDone }: { staff: Staff[]; leadId?: string; onDone: () => void }) {
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [due, setDue] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const today = pkToday();
  const quick = [
    { label: "Today", value: today },
    { label: "Tomorrow", value: addDays(today, 1) },
    { label: "In a week", value: addDays(today, 7) },
  ];
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setError("");
        start(async () => {
          const result = await createTask({ title, assignee, due, leadId });
          if (result.ok) onDone();
          else setError(result.error);
        });
      }}
      className="jd-stack"
    >
      <div className="jd-f">
        <label htmlFor="task-title">What needs doing?</label>
        <input id="task-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} />
      </div>
      <Select label="Who" value={assignee} options={[{ value: "", label: "Anyone" }, ...staff.map((person) => ({ value: person.email, label: person.name }))]} onChange={setAssignee} />
      <div>
        <DateField label="By when" value={due} min={today} onChange={setDue} clearable placeholder="No date" />
        <div role="group" aria-label="Quick dates" className="jd-chips mt-2.5">
          {quick.map((option) => (
            <button key={option.label} type="button" aria-pressed={due === option.value} onClick={() => setDue(due === option.value ? "" : option.value)}>{option.label}</button>
          ))}
        </div>
      </div>
      <ErrorText error={error} />
      <button type="submit" disabled={pending || title.trim().length < 2} className="jd-btn l">{pending ? "Adding…" : "Add task"}</button>
    </form>
  );
}

function TaskRow({ task, base }: { task: Task; base: string }) {
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const change = (next: TaskStatus) => {
    const previous = status;
    setStatus(next);
    setError("");
    start(async () => {
      const result = await updateTask(task.id, { status: next });
      if (!result.ok) {
        setStatus(previous);
        setError(result.error);
      }
    });
  };
  if (gone) return null;
  const done = status === "done";
  const overdue = task.due && !done && task.due < pkToday();
  return (
    <li>
      <div className="jd-line">
        <button
          type="button"
          role="checkbox"
          aria-checked={done}
          aria-label={done ? `Mark “${task.title}” not done` : `Mark “${task.title}” done`}
          onClick={() => change(done ? "todo" : "done")}
          className="-ml-2.5 grid h-11 w-11 shrink-0 place-items-center"
        >
          <span className={cn("grid h-6 w-6 place-items-center rounded-full border-[1.5px] transition-colors", done ? "border-[#2e7d3c] bg-[#2e7d3c] text-[#ffffff]" : "border-[#858f80] bg-[#ffffff]")}>
            {done ? <Icon name="check" size={13} /> : null}
          </span>
        </button>
        <button type="button" className="jd-row" aria-haspopup="dialog" onClick={() => setOpen(true)}>
          <span className="g">
            <span className={cn("wrap", done && "text-[#5a6156]")}>{task.title}</span>
            <small className="wrap">
              {[task.assigneeName ?? "Anyone", task.leadName].filter(Boolean).join(" · ")}
            </small>
          </span>
          <span className="flex shrink-0 flex-col-reverse items-end gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          {status === "doing" ? <span className="jd-pill">Doing</span> : null}
          {task.due ? <time dateTime={task.due} className={overdue ? "!text-[#a32d2d]" : undefined}>{overdue ? "Late · " : ""}{dueText(task.due)}</time> : null}
          </span>
          <Icon name="chevronRight" size={18} className="end" />
        </button>
      </div>
      <ErrorText error={error} />
      {open ? (
        <Sheet title="Task" onClose={() => setOpen(false)} place="mid">
          <p className="text-[17px] leading-snug [overflow-wrap:anywhere]">{task.title}</p>
          <p className="jd-note mt-1">{[task.assigneeName ?? "Anyone", task.due ? `by ${dueText(task.due)}` : "no date"].join(" · ")}</p>
          <div role="group" aria-label="Where it stands" className="jd-seg mt-4">
            {(Object.keys(TASK_STATUS_LABEL) as TaskStatus[]).map((s) => (
              <button key={s} type="button" aria-pressed={status === s} disabled={pending} onClick={() => change(s)}>{TASK_STATUS_LABEL[s]}</button>
            ))}
          </div>
          <ul className="jd-rows mt-3">
            {task.leadId ? (
              <li>
                <Link href={`${base}/leads/${task.leadId}`} className="jd-row slim">
                  <Icon name="leads" className="lead" />
                  <span className="g"><span>Open {task.leadName ?? "the lead"}</span></span>
                  <Icon name="chevronRight" size={18} className="end" />
                </Link>
              </li>
            ) : null}
            <li>
              <button
                type="button"
                className="jd-row slim quiet"
                disabled={pending}
                onClick={() =>
                  start(async () => {
                    const result = await updateTask(task.id, { delete: true });
                    if (result.ok) setGone(true);
                    else setError(result.error);
                  })
                }
              >
                <Icon name="trash" className="lead" />
                <span className="g"><span>Delete this task</span></span>
              </button>
            </li>
          </ul>
        </Sheet>
      ) : null}
    </li>
  );
}

export function TaskList({ tasks, base, empty }: { tasks: Task[]; base: string; empty: string }) {
  return tasks.length ? (
    <ul className="jd-rows">
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} base={base} />
      ))}
    </ul>
  ) : (
    <p className="jd-note py-2">{empty}</p>
  );
}

/** Mine, everyone else's and done, one list at a time. */
export function TaskTabs({ mine, others, done, base }: { mine: Task[]; others: Task[]; done: Task[]; base: string }) {
  const [tab, setTab] = useState<"mine" | "others" | "done">("mine");
  const lists = { mine: { label: "Mine", tasks: mine, empty: "Nothing on your list." }, others: { label: "The rest", tasks: others, empty: "Nothing open for anyone else." }, done: { label: "Done", tasks: done, empty: "Nothing done yet." } };
  return (
    <div className="jd-stack">
      <div role="group" aria-label="Show" className="jd-seg">
        {(Object.keys(lists) as (typeof tab)[]).map((key) => (
          <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>
            {lists[key].label}
            {key !== "done" ? <em>{lists[key].tasks.length}</em> : null}
          </button>
        ))}
      </div>
      <section className="jd-card jd-list" aria-label={lists[tab].label}>
        {lists[tab].tasks.length ? <TaskList key={tab} tasks={lists[tab].tasks} base={base} empty="" /> : <p className="jd-empty">{lists[tab].empty}</p>}
      </section>
    </div>
  );
}
