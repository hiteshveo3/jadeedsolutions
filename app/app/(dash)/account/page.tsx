import type { Metadata } from "next";
import { AccountPanel } from "@/components/system/AccountPanel";
import { adminAuth } from "@/lib/firebase/admin";
import { getClient } from "@/lib/portal/data";
import { appBase, isClient, requireUser } from "@/lib/system/session";
import { ROLE_LABEL } from "@/lib/system/types";

export const metadata: Metadata = { title: "Your account" };

/* Everyone's own login: name, how they sign in, password, signing out (owner, 22 Dec 2026). */
export default async function AccountPage() {
  const [user, base] = await Promise.all([requireUser(), appBase()]);
  const [record, client] = await Promise.all([
    adminAuth().getUser(user.uid).catch(() => null),
    isClient(user.role) && user.clientId ? getClient(user.clientId).catch(() => null) : null,
  ]);
  const ways = record?.providerData.map((p) => p.providerId) ?? [];
  const created = record?.metadata.creationTime;
  return (
    <AccountPanel
      base={base}
      name={record?.displayName || user.name}
      email={user.email}
      role={ROLE_LABEL[user.role]}
      business={client?.businessName}
      hasPassword={ways.includes("password")}
      hasGoogle={ways.includes("google.com")}
      since={created ? new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(new Date(created)) : undefined}
      receipts={user.role === "visitor"}
    />
  );
}
