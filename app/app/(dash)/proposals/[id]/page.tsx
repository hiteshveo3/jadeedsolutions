import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProposalDecision, ProposalView } from "@/components/portal/Proposals";
import { BackLink, EmptyState } from "@/components/system/Page";
import { getProposal } from "@/lib/portal/data";
import { appBase, isClient, requireUser } from "@/lib/system/session";

export const metadata: Metadata = { title: "Proposal" };

/* One proposal for the client: the key terms, then Approve or Decline. */
export default async function ProposalPage({ params }: { params: Promise<{ id: string }> }) {
  const [user, base, { id }] = await Promise.all([requireUser(), appBase(), params]);
  if (!isClient(user.role) || !user.clientId) return <EmptyState icon="lock" title="Client portal" body="The team reads proposals on each client's page." />;
  const proposal = await getProposal(user.clientId, id);
  if (!proposal || proposal.status === "draft") notFound();
  const decision =
    proposal.status === "sent" ? (
      user.role === "client" ? (
        <ProposalDecision proposalId={proposal.id} />
      ) : (
        <p className="jd-say">The business owner approves proposals.</p>
      )
    ) : null;
  return (
    <div className="mx-auto max-w-[820px]">
      <BackLink href={`${base}/proposals`}>Proposals</BackLink>
      <ProposalView proposal={proposal} decision={decision} />
    </div>
  );
}
