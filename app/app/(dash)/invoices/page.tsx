import type { Metadata } from "next";
import Link from "next/link";
import { InvoiceList } from "@/components/portal/Invoices";
import { EmptyState, Note, PageHeader, RING, Ring } from "@/components/system/Page";
import { textLink } from "@/components/system/ui";
import { money } from "@/lib/money";
import { StatementsPanel } from "@/components/portal/Statements";
import { billingSettings, listInvoices, listStatements } from "@/lib/portal/data";
import { appBase, requireUser } from "@/lib/system/session";

export const metadata: Metadata = { title: "Invoices" };

/* Invoices (from Jadeed Marketing): Sameer sees every client's; a client owner sees their own
   (client staff can't). */
export default async function InvoicesPage() {
  const [user, base] = await Promise.all([requireUser(), appBase()]);

  if (user.role === "client" && user.clientId) {
    const [allInvoices, statements] = await Promise.all([listInvoices(user.clientId), user.role === "client" ? listStatements(user.clientId) : Promise.resolve([])]);
    const invoices = allInvoices.filter((invoice) => invoice.status !== "draft");
    const open = statements.filter((statement) => statement.status !== "invoiced");
    return (
      <>
        <PageHeader title="Invoices" description="Fees on completed, paid jobs only. You see a statement first, then the invoice." />
        {open.length ? <div className="mb-[18px]"><StatementsPanel statements={open} side="client" /></div> : null}
        <InvoiceList invoices={invoices} side="client" isAdmin={false} base={base} />
      </>
    );
  }
  if (user.role !== "admin") return <EmptyState icon="lock" title="Not available" body="Invoices are for Sameer and each client's owner." />;

  const [invoices, billing] = await Promise.all([listInvoices(), billingSettings()]);
  // Clients pay in different currencies, so amounts are added up per currency.
  const sum = (status: string) => {
    const totals = new Map<string, number>();
    for (const i of invoices) if (i.status === status) totals.set(i.currency, (totals.get(i.currency) ?? 0) + i.totalCents);
    return totals.size ? [...totals].map(([currency, cents]) => money(cents, currency)).join(" + ") : money(0);
  };
  const count = (status: string) => invoices.filter((i) => i.status === status).length;
  const parts = [
    { label: "To collect", key: "sent", value: count("sent"), color: RING[1] },
    { label: "Drafts to check", key: "draft", value: count("draft"), color: RING[2] },
    { label: "Paid", key: "paid", value: count("paid"), color: RING[0] },
  ];
  return (
    <>
      <PageHeader title="Invoices" />
      {!billing ? (
        <Note className="mb-4">
          Add your bank details in <Link href={`${base}/settings`} className={textLink}>Settings</Link> before sending an invoice.
        </Note>
      ) : null}
      <div className="jd-ringgrid">
        <section className="jd-card jd-sum" aria-label="Money">
          <Ring small value={count("sent")} label="to collect" parts={parts} />
          <ul className="jd-legend">
            {parts.map((part) => (
              <li key={part.key}>
                <div>
                  <i style={{ background: part.color }} />
                  <span>{part.label}</span>
                  <em className="!text-[15px]">{sum(part.key)}</em>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <InvoiceList invoices={invoices.filter((i) => i.status !== "void")} side="team" isAdmin base={base} showClient />
      </div>
    </>
  );
}
