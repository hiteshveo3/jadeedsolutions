import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientPeople, ClientSettings, DraftInvoiceButton } from "@/components/portal/Clients";
import { InvoiceList } from "@/components/portal/Invoices";
import { MessageThread } from "@/components/portal/Messages";
import { ProposalEditor, ProposalStatus, ProposalView } from "@/components/portal/Proposals";
import { ResultsRecord } from "@/components/portal/Results";
import { UpdateComposer, UpdateList } from "@/components/portal/Updates";
import { Icon } from "@/components/system/Icon";
import { BackLink, EmptyState, Panel, RING, Ring } from "@/components/system/Page";
import { Chip, primaryButton } from "@/components/system/ui";
import { money } from "@/lib/money";
import { clientTotals, getClient, getProposal, listClientPeople, listInvoices, listMessages, listProposals, listResults, listStatements, listUpdates } from "@/lib/portal/data";
import { partnership } from "@/lib/partnership";
import { RESULT_STEPS } from "@/components/portal/resultSteps";
import { SendStatementButton, StatementsPanel } from "@/components/portal/Statements";
import { appBase, isStaff, requireUser } from "@/lib/system/session";
import { CLIENT_STATUS_LABEL } from "@/lib/system/types";
import { pkMonth } from "@/lib/utils";

export const metadata: Metadata = { title: "Client" };

const TABS = [
  ["overview", "Overview"],
  ["messages", "Messages"],
  ["results", "Results"],
  ["updates", "Updates"],
  ["proposals", "Proposals"],
  ["invoices", "Invoices"],
  ["people", "People"],
  ["settings", "Settings"],
] as const;
type Tab = (typeof TABS)[number][0];

/* One client's workspace for the team (from Jadeed Marketing): the same data the client sees
   in their portal, plus team-only notes and settings. */
export default async function ClientWorkspace({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ tab?: string; p?: string }> }) {
  const [user, base, { id }, query] = await Promise.all([requireUser(), appBase(), params, searchParams]);
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="This is the Jadeed team's view of a client." />;
  const client = await getClient(id);
  if (!client) notFound();
  const tab: Tab = (TABS.find(([key]) => key === query.tab)?.[0] ?? "overview") as Tab;
  const isAdmin = user.role === "admin";
  const href = (key: Tab, extra = "") => `${base}/clients/${client.id}?tab=${key}${extra}`;

  const [results, invoices, statements] = await Promise.all([listResults(client.id), listInvoices(client.id), listStatements(client.id)]);
  const totals = clientTotals(results, invoices, pkMonth());
  const steps = RESULT_STEPS.map((step, i) => ({ label: step.label, color: [RING[3], RING[2], RING[1], RING[0]][i], value: results.filter((r) => step.statuses.includes(r.status)).length }));

  return (
    <>
      <BackLink href={`${base}/clients`}>Clients</BackLink>
      <div className="jd-head !mb-4">
        <div>
          <h1>{client.businessName}</h1>
          <p>{[client.contactName, client.territory].filter(Boolean).join(" · ")}</p>
        </div>
        <div className="do"><Chip on={client.status === "active"}>{CLIENT_STATUS_LABEL[client.status]}</Chip></div>
      </div>

      <nav aria-label="Client sections" className="jd-seg many mb-5">
        {TABS.map(([key, label]) => (
          <Link key={key} href={href(key)} scroll={false} aria-current={tab === key ? "page" : undefined}>{label}</Link>
        ))}
      </nav>

      <div>
        {tab === "overview" ? (
          <div className="jd-ringgrid">
            <section className="jd-card jd-sum" aria-label="Customers">
              <Ring small value={totals.leadsAll} label={totals.leadsAll === 1 ? "customer" : "customers"} parts={steps} />
              <ul className="jd-legend">
                {[...steps].reverse().map((step) => (
                  <li key={step.label}><div><i style={{ background: step.color }} /><span>{step.label}</span><em>{step.value}</em></div></li>
                ))}
              </ul>
            </section>
            <div className="jd-stack">
              <section className="jd-card jd-pad" aria-label="Numbers">
                <p className="jd-kv"><span>New this month</span><span>{totals.leadsThisMonth}</span></p>
                <p className="jd-kv"><span>Customers paid them</span><span>{money(totals.revenueCents, client.currency)}</span></p>
                <p className="jd-kv"><span>Our fee</span><span>{client.feePercent}% of paid jobs</span></p>
                <p className="jd-kv"><span>Fees not invoiced yet</span><span>{money(totals.feesUninvoicedCents, client.currency)}</span></p>
                <p className="jd-kv"><span>On unpaid invoices</span><span>{money(totals.dueCents, client.currency)}</span></p>
              </section>
              <section className="jd-card jd-list" aria-label="Contact">
                <ul className="jd-rows">
                  <li>
                    <a href={`mailto:${client.ownerEmail}`} className="jd-row slim">
                      <Icon name="mail" className="lead" />
                      <span className="g"><span>{client.ownerEmail}</span></span>
                    </a>
                  </li>
                  {client.phone ? (
                    <li>
                      <a href={`tel:${client.phone}`} className="jd-row slim">
                        <Icon name="phone" className="lead" />
                        <span className="g"><span>{client.phone}</span></span>
                      </a>
                    </li>
                  ) : null}
                  {client.website ? (
                    <li>
                      <a href={/^https?:/.test(client.website) ? client.website : `https://${client.website}`} target="_blank" rel="noopener noreferrer" className="jd-row slim">
                        <Icon name="globe" className="lead" />
                        <span className="g"><span>{client.website}</span></span>
                      </a>
                    </li>
                  ) : null}
                  {client.leadId ? (
                    <li>
                      <Link href={`${base}/leads/${client.leadId}`} className="jd-row slim">
                        <Icon name="leads" className="lead" />
                        <span className="g"><span>The original lead</span></span>
                        <Icon name="chevronRight" size={18} className="end" />
                      </Link>
                    </li>
                  ) : null}
                </ul>
              </section>
            </div>
          </div>
        ) : null}

        {tab === "results" ? <ResultsRecord results={results} clientId={client.id} feePercent={client.feePercent} canSeeMoney isAdmin={isAdmin} currency={client.currency} /> : null}

        {tab === "updates" ? <UpdatesTab clientId={client.id} /> : null}

        {tab === "messages" ? <MessageThread messages={await listMessages(client.id)} side="team" clientId={client.id} otherName={client.contactName || client.businessName} subtitle={client.businessName} layout="embedded" /> : null}

        {tab === "proposals" ? <ProposalsTab clientId={client.id} selected={query.p} base={base} /> : null}

        {tab === "invoices" ? (
          <div className="space-y-4">
            {isAdmin ? (
              <Panel title="Statement, then invoice">
                <p className="jd-note mb-4">
                  {totals.feesUninvoicedCents ? `${money(totals.feesUninvoicedCents, client.currency)} in fees from paid jobs isn't on an invoice yet.` : "Every paid job is already on an invoice."} Paid, qualified jobs go on a monthly statement first. The client has {partnership.statementReviewDays} days to say a line is wrong; then the invoice is drafted from the accepted lines. This runs on the 1st of each month, or you can start it here.
                </p>
                <div className="flex flex-wrap items-start gap-3">
                  <SendStatementButton clientId={client.id} />
                  <DraftInvoiceButton clientId={client.id} />
                </div>
              </Panel>
            ) : null}
            <StatementsPanel statements={statements} reviewItems={results.filter((r) => r.status === "paid" && !r.invoiceId && (r.disputed || (r.qualification && r.qualification !== "qualified")))} side="team" currency={client.currency} />
            <InvoiceList invoices={invoices} side="team" isAdmin={isAdmin} base={base} />
          </div>
        ) : null}

        {tab === "people" ? <PeopleTab clientId={client.id} /> : null}

        {tab === "settings" ? (
          <Panel title="Client settings">
            <ClientSettings client={client} isAdmin={isAdmin} />
          </Panel>
        ) : null}
      </div>
    </>
  );
}

async function UpdatesTab({ clientId }: { clientId: string }) {
  const updates = await listUpdates(clientId);
  return (
    <div className="space-y-4">
      <Panel title="Post an update">
        <UpdateComposer clientId={clientId} />
      </Panel>
      <UpdateList updates={updates} empty="No updates yet. Post what was done each week, and a short report each month." />
    </div>
  );
}

async function ProposalsTab({ clientId, selected, base }: { clientId: string; selected?: string; base: string }) {
  const proposals = await listProposals(clientId);
  const current = selected && selected !== "new" ? await getProposal(clientId, selected) : null;
  const editing = selected === "new" || (current && current.status === "draft");
  return (
    <div className="grid grid-cols-1 gap-4 items-start lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-5">
      <div className="jd-stack">
        <Link href={`${base}/clients/${clientId}?tab=proposals&p=new`} className={primaryButton}>
          <Icon name="plus" size={18} />
          New proposal
        </Link>
        {proposals.length ? (
          <section className="jd-card jd-list" aria-label="Proposals">
            <ul className="jd-rows">
              {proposals.map((proposal) => (
                <li key={proposal.id}>
                  <Link href={`${base}/clients/${clientId}?tab=proposals&p=${proposal.id}`} aria-current={proposal.id === current?.id ? "true" : undefined} className="jd-row">
                    <span className="g"><span className="wrap">{proposal.title}</span></span>
                    <ProposalStatus proposal={proposal} team />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
      <div className="min-w-0">
        {editing ? (
          <Panel title={current ? "Edit the draft" : "New proposal"}>
            <ProposalEditor key={current?.id ?? "new"} clientId={clientId} proposal={current ?? undefined} />
          </Panel>
        ) : current ? (
          <ProposalView proposal={current} team />
        ) : (
          <Panel>
            <p className="jd-note">Pick a proposal, or write a new one. The client sees it once you send it, and approves it in their portal.</p>
          </Panel>
        )}
      </div>
    </div>
  );
}

async function PeopleTab({ clientId }: { clientId: string }) {
  const { people, invites } = await listClientPeople(clientId);
  return (
    <Panel title="People with a portal login">
      <ClientPeople people={people} invites={invites} clientId={clientId} canManage embedded />
    </Panel>
  );
}
