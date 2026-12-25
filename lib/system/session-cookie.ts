import { SESSION_COOKIE } from "@/lib/firebase/config";

/** Five days, as on Jadeed Marketing. */
export const SESSION_MS = 5 * 24 * 60 * 60 * 1000;

type Jar = { set: (name: string, value: string, options: Record<string, unknown>) => unknown };

/** The one place the session cookie is written: httpOnly, so page scripts can never read it. */
export function setSessionCookie(jar: Jar, value: string) {
  jar.set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: value ? SESSION_MS / 1000 : 0,
  });
}
