import type { Metadata } from "next";
import Link from "next/link";
import { ProposalStatus } from "@/components/portal/Proposals";
import { Icon } from "@/components/system/Icon";
import { EmptyState, PageHeader } from "@/components/system/Page";
import { listProposals } from "@/lib/portal/data";
import { appBase, isClient, requireUser } from "@/lib/system/session";
import { ago } from "@/lib/utils";

export const metadata: Metadata = { title: "Proposals" };

export default async function ProposalsPage() {
  const [user, base] = await Promise.all([requireUser(), appBase()]);
  if (!isClient(user.role) || !user.clientId) return <EmptyState icon="lock" title="Client portal" body="Proposals are written on each client's page, under Proposals." />;
  const proposals = (await listProposals(user.clientId)).filter((p) => p.status !== "draft");
  return (
    <div className="mx-auto max-w-[760px]">
      <PageHeader title="Proposals" />
      <section className="jd-card jd-list" aria-label="Proposals">
        {proposals.length ? (
          <ul className="jd-rows">
            {proposals.map((proposal) => (
              <li key={proposal.id}>
                <Link href={`${base}/proposals/${proposal.id}`} className="jd-row">
                  <span className="jd-tile"><Icon name="document" size={20} /></span>
                  <span className="g"><span className="wrap">{proposal.title}</span><small>{proposal.sentAt ? `Sent ${ago(proposal.sentAt)}` : ""}</small><span className="!block pt-1.5 sm:!hidden"><ProposalStatus proposal={proposal} /></span></span>
                  <span className="hidden shrink-0 sm:block"><ProposalStatus proposal={proposal} /></span>
                  <Icon name="chevronRight" size={18} className="end" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="jd-empty">No proposals yet. When Sameer sends one, it appears here.</p>
        )}
      </section>
    </div>
  );
}
