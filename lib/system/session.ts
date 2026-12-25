import { AsyncResource } from "node:async_hooks";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminAuth } from "@/lib/firebase/admin";
import { SESSION_COOKIE } from "@/lib/firebase/config";
import { safeNext } from "./safe-next";
import { STAFF_ROLES, type Role } from "./types";

/* Server helpers for the dashboard: who is signed in, and where the dashboard lives
   (app.jadeedsolutions.com serves it at the root; on localhost and the main domain it is
   under /app). Same as Jadeed Marketing. */

export type SessionUser = {
  uid: string;
  email: string;
  name: string;
  picture?: string;
  role: Role;
  clientId?: string;
  /** Google accounts are always verified; email/password accounts only after the link. */
  emailVerified: boolean;
};

// Keep unfiltered request data outside the promise chain handed to React.
// Its development traces otherwise include intermediate cookie and token values.
export function serverRead<T>(read: () => Promise<T>): Promise<T> {
  if (process.env.NODE_ENV !== "development") return read();
  const scope = new AsyncResource("SessionProjection");
  return new Promise((resolve, reject) => {
    read().then(scope.bind(resolve), scope.bind(reject)).finally(() => scope.emitDestroy());
  });
}

export function getSessionUser(): Promise<SessionUser | null> {
  return serverRead(async () => {
    const value = (await cookies()).get(SESSION_COOKIE)?.value;
    if (!value) return null;
    // Only authentication failures become a signed-out session. Framework
    // request errors above must still propagate during server rendering.
    let d;
    try {
      d = await adminAuth().verifySessionCookie(value, true);
    } catch {
      return null;
    }
    return {
      uid: d.uid,
      email: d.email ?? "",
      name: (d.name as string | undefined) ?? d.email ?? "",
      picture: d.picture,
      role: ((d.role as Role | undefined) ?? "visitor") as Role,
      clientId: d.clientId as string | undefined,
      emailVerified: d.email_verified === true,
    };
  });
}

/** "" on app.jadeedsolutions.com, "/app" everywhere else. */
export function appBase(): Promise<string> {
  return serverRead(async () => (await headers()).get("host")?.startsWith("app.") ? "" : "/app");
}

/** For dashboard pages: redirects to the sign-in page when signed out, and back here afterwards. */
export async function requireUser(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) {
    const next = safeNext(await serverRead(async () => (await headers()).get("x-app-path")));
    redirect(`${await appBase()}/login${next ? `?next=${encodeURIComponent(next)}` : ""}`);
  }
  return user;
}

export function isStaff(role: Role) {
  return STAFF_ROLES.includes(role);
}

export function isClient(role: Role) {
  return role === "client" || role === "client_staff";
}
