import type { Metadata } from "next";
import Link from "next/link";
import { NewClientForm, type ClientPrefill } from "@/components/portal/Clients";
import { Icon } from "@/components/system/Icon";
import { BackLink, EmptyState, PageHeader, Panel } from "@/components/system/Page";
import { Chip, primaryButton } from "@/components/system/ui";
import { adminDb } from "@/lib/firebase/admin";
import { listClients } from "@/lib/portal/data";
import { appBase, isStaff, requireUser } from "@/lib/system/session";
import { CLIENT_STATUS_LABEL } from "@/lib/system/types";
import { ago, initials } from "@/lib/utils";

export const metadata: Metadata = { title: "Clients" };

/* Clients (from Jadeed Marketing): every partnership, with unread messages first. New clients
   usually come from a won lead (?fromLead=<id> fills the form). */
export default async function ClientsPage({ searchParams }: { searchParams: Promise<{ fromLead?: string; new?: string }> }) {
  const [user, base, params] = await Promise.all([requireUser(), appBase(), searchParams]);
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="Clients are managed by the Jadeed team." />;

  const clients = await listClients();
  let prefill: ClientPrefill | undefined;
  if (params.fromLead && /^[A-Za-z0-9]{6,40}$/.test(params.fromLead)) {
    const lead = await adminDb().collection("leads").doc(params.fromLead).get();
    if (lead.exists) {
      prefill = {
        leadId: lead.id,
        businessName: lead.get("business.name") ?? "",
        contactName: lead.get("contact.name") ?? "",
        ownerEmail: lead.get("contact.email") ?? "",
        phone: lead.get("contact.phone") ?? "",
        trade: lead.get("business.trade") ?? "",
        city: lead.get("business.city") ?? "",
        country: lead.get("business.country") ?? "",
        website: lead.get("business.website") ?? "",
      };
    }
  }
  const showForm = Boolean(prefill) || params.new === "1" || clients.length === 0;
  const waiting = (c: (typeof clients)[number]) => c.lastMessageFrom === "client";
  const sorted = [...clients].sort((a, b) => Number(waiting(b)) - Number(waiting(a)) || (b.lastMessageAt ?? b.createdAt).localeCompare(a.lastMessageAt ?? a.createdAt));

  if (showForm) {
    return (
      <div className="mx-auto max-w-[760px]">
        {clients.length ? <BackLink href={`${base}/clients`}>Clients</BackLink> : null}
        <PageHeader title="New client" />
        <Panel><NewClientForm base={base} prefill={prefill} isAdmin={user.role === "admin"} /></Panel>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Clients"
        actions={
          <Link href={`${base}/clients?new=1`} className={primaryButton}>
            <Icon name="plus" size={18} />
            New client
          </Link>
        }
      />
      <section className="jd-card jd-list" aria-label="Clients">
        <ul className="jd-rows">
          {sorted.map((client) => (
            <li key={client.id}>
              <Link href={`${base}/clients/${client.id}${waiting(client) ? "?tab=messages" : ""}`} className="jd-row">
                <span className="jd-tile" aria-hidden="true">{initials(client.businessName)}</span>
                <span className="g">
                  <span>{client.businessName}</span>
                  <small>{[client.trade, client.city, `${client.feePercent}% fee`].filter(Boolean).join(" · ")}</small>
                </span>
                {waiting(client) ? <span className="jd-pill full">Reply</span> : <Chip on={client.status === "active"}>{CLIENT_STATUS_LABEL[client.status]}</Chip>}
                {client.lastMessageAt ? <time dateTime={client.lastMessageAt} className="hidden sm:block">{ago(client.lastMessageAt)}</time> : null}
                <Icon name="chevronRight" size={18} className="end" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
