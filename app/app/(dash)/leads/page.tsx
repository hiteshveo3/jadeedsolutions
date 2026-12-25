import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";
import { ResultsRecord } from "@/components/portal/Results";
import { NextStepButton } from "@/components/system/LeadActions";
import { ListFilters } from "@/components/system/ListFilters";
import { ContactLinks, LeadPeek, LeadRow, ScoreBadge, leadLine, leadName } from "@/components/system/LeadViews";
import { EmptyState, PageHeader, Panel } from "@/components/system/Page";
import { getClient, listResults } from "@/lib/portal/data";
import { listLeads } from "@/lib/system/data";
import { appBase, isClient, isStaff, requireUser } from "@/lib/system/session";
import { LEAD_STATUS_LABEL, type Lead, type LeadStatus } from "@/lib/system/types";
import { ago, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Leads" };

type Params = { view?: string; step?: string; q?: string; score?: string; status?: string; source?: string; owner?: string; lead?: string };

function matches(lead: Lead, params: Params) {
  if (params.score && lead.score !== params.score) return false;
  if (params.status && lead.status !== params.status) return false;
  if (params.source && lead.source !== params.source) return false;
  if (params.owner === "none" && lead.assignedTo) return false;
  if (params.owner && params.owner !== "none" && lead.assignedTo !== params.owner) return false;
  if (params.q) {
    const haystack = [lead.business.name, lead.contact.name, lead.contact.email, lead.contact.phone, lead.business.service, lead.business.trade, lead.business.city, lead.business.country]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (!params.q.toLowerCase().split(/\s+/).every((word) => haystack.includes(word))) return false;
  }
  return true;
}

const STEPS: { key: LeadStatus; label: string; empty: string }[] = [
  { key: "new", label: "To contact", empty: "Nobody waiting. New leads land here first." },
  { key: "contacted", label: "In touch", empty: "Nobody here. Leads move here once you’ve contacted them." },
  { key: "call_booked", label: "Call booked", empty: "No calls booked right now." },
  { key: "audit_sent", label: "Audit sent", empty: "No audits out right now." },
];

function Views({ base, on }: { base: string; on: "steps" | "all" | "board" }) {
  const views = [["steps", "Steps", "/leads"], ["all", "All leads", "/leads?view=all"], ["board", "Board", "/pipeline"]] as const;
  return (
    <nav aria-label="Views" className="jd-seg w-full sm:w-[330px]">
      {views.map(([key, label, href]) => (
        <Link key={key} href={`${base}${href}`} aria-current={on === key ? "page" : undefined}>{label}</Link>
      ))}
    </nav>
  );
}

/* Leads. "Steps" shows one stage at a time with one main button per lead (IHR Dream's job board);
   "All leads" is the searchable list with a panel beside it on computers; "Board" is the drag board.
   Clients see their shared record of customers here instead. */
export default async function LeadsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const [user, base, params] = await Promise.all([requireUser(), appBase(), searchParams]);
  if (isClient(user.role) && user.clientId) {
    const [client, results] = await Promise.all([getClient(user.clientId), listResults(user.clientId)]);
    return <ResultsRecord heading="Results" results={results} feePercent={client?.feePercent ?? 10} canSeeMoney={user.role === "client"} currency={client?.currency} start={params.step} />;
  }
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="Leads are for the Jadeed team." />;

  const all = await listLeads(300);
  const filtered = Boolean(params.q || params.score || params.status || params.source || params.owner || params.lead);

  if (params.view !== "all" && !filtered) {
    const count = (key: LeadStatus) => all.filter((lead) => lead.status === key).length;
    const step = STEPS.find((s) => s.key === params.step) ?? STEPS.find((s) => count(s.key)) ?? STEPS[0];
    const order = { A: 0, B: 1, C: 2 };
    const leads = all.filter((lead) => lead.status === step.key).sort((a, b) => order[a.score] - order[b.score] || b.createdAt.localeCompare(a.createdAt));
    return (
      <>
        <PageHeader title="Leads" actions={<div className="hidden sm:block"><Views base={base} on="steps" /></div>} />
        <div className="mb-5 sm:hidden"><Views base={base} on="steps" /></div>
        <nav aria-label="Steps" className="jd-steps" style={{ "--n": 4 } as CSSProperties}>
          {STEPS.map((s) => (
            <Link key={s.key} href={`${base}/leads?step=${s.key}`} scroll={false} aria-current={s.key === step.key ? "true" : undefined}>
              <i>{count(s.key)}</i>
              {s.label}
            </Link>
          ))}
        </nav>
        {leads.length ? (
          <ul className="jd-cards">
            {leads.map((lead) => (
              <li key={lead.id} className="jd-card jd-pad">
                <Link href={`${base}/leads/${lead.id}`} className="flex items-start gap-3">
                  <ScoreBadge score={lead.score} />
                  <div className="min-w-0 flex-1">
                    <h3>{leadName(lead)}</h3>
                    <span className="jd-meta"><span className="g">{leadLine(lead) || lead.contact.name || "—"}</span><time dateTime={lead.createdAt}>{ago(lead.createdAt)}</time></span>
                  </div>
                </Link>
                {lead.nextStep || lead.scoreReason ? <p className="jd-note line-clamp-3">{lead.nextStep || lead.scoreReason}</p> : null}
                <div className="mt-auto flex flex-col gap-2.5 pt-1">
                  <ContactLinks lead={lead} />
                  <NextStepButton leadId={lead.id} status={lead.status} clientId={lead.clientId} base={base} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <Panel><p className="jd-empty">{all.length ? step.empty : "No leads yet. The free audit form and Jadeed AI chats bring them here."}</p></Panel>
        )}
      </>
    );
  }

  const leads = all.filter((lead) => matches(lead, params));
  const selected = params.lead ? all.find((lead) => lead.id === params.lead) : undefined;
  const query = (changes: Partial<Params>) => {
    const next = new URLSearchParams(Object.entries({ ...params, view: "all", ...changes }).filter(([, v]) => v) as [string, string][]);
    return `?${next}`;
  };
  const counts = (score: string) => all.filter((lead) => matches(lead, { ...params, score, lead: undefined })).length;

  return (
    <>
      <PageHeader title="Leads" description={leads.length === all.length ? `${all.length}, newest first` : `${leads.length} of ${all.length}, newest first`} actions={<div className="hidden sm:block"><Views base={base} on="all" /></div>} />
      <div className="mb-4 sm:hidden"><Views base={base} on="all" /></div>
      <Suspense>
        <ListFilters
          search="Name, business, email, phone or city"
          chips={[{ param: "score", label: "Score", options: ["A", "B", "C"].map((score) => ({ value: score, label: score, count: counts(score) })) }]}
          menus={[
            { param: "status", label: "Status", options: (Object.keys(LEAD_STATUS_LABEL) as LeadStatus[]).map((s) => ({ value: s, label: LEAD_STATUS_LABEL[s] })) },
            { param: "source", label: "Source", options: [{ value: "form", label: "Audit form" }, { value: "chat", label: "Jadeed AI chat" }] },
          ]}
        />
      </Suspense>

      <div className={cn("mt-4 grid grid-cols-1 items-start gap-5", selected && "lg:grid-cols-[minmax(0,1fr)_380px]")}>
        <section className="jd-card jd-list" aria-label="Leads">
          {leads.length ? (
            <ul className="jd-rows">
              {leads.map((lead) => (
                <li key={lead.id}>
                  {/* Phones open the full page; computers open the panel beside the list. */}
                  <div className="lg:hidden"><LeadRow lead={lead} href={`${base}/leads/${lead.id}`} /></div>
                  <div className="hidden lg:block"><LeadRow lead={lead} href={`${base}/leads${query({ lead: lead.id })}`} scroll={false} current={lead.id === selected?.id} /></div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="jd-empty">{all.length ? "No leads match. Try fewer filters." : "No leads yet. The free audit form and Jadeed AI chats bring them here."}</p>
          )}
        </section>
        {selected ? (
          <div className="sticky top-6 hidden lg:block">
            <LeadPeek lead={selected} href={`${base}/leads/${selected.id}`} closeHref={`${base}/leads${query({ lead: undefined })}`} />
          </div>
        ) : null}
      </div>
      {all.length >= 300 ? <p className="jd-note mt-3">Showing the newest 300 leads.</p> : null}
    </>
  );
}
