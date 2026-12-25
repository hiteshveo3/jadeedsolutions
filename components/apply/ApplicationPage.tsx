import { getSessionUser, serverRead } from "@/lib/system/session";
import { GuidedApplication } from "./GuidedApplication";
import { applicationReturnHref, readApplicationEntry } from "./entry";

export type ApplicationPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// Service browsing is public. Only a verified account can start the questions.
// Keep profiles, roles and session identifiers out of the client component.
export async function ApplicationPage({ placement, searchParams }: ApplicationPageProps & { placement: "apply" | "contact" }) {
  const [query, applicant] = await Promise.all([searchParams, serverRead(async () => {
    const user = await getSessionUser();
    return user?.emailVerified && user.email
      ? { email: user.email.trim().toLowerCase(), name: user.name === user.email ? "" : user.name }
      : undefined;
  })]);
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (typeof value === "string") params.set(key, value);
  }
  const selected = readApplicationEntry(params, placement);
  const entry = {
    ...selected,
    returnHref: applicationReturnHref(params, selected.data.need, selected.data.package, placement),
  };
  return <GuidedApplication key={JSON.stringify([entry.returnHref, entry.skipService, applicant?.email])} placement={placement} entry={entry} applicant={applicant} />;
}
