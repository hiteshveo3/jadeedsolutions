"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/* Editorial system (owner, 8 Dec 2026): no sliding or scaling entrances on the public site.
   Framer Motion still fades opacity, briefly; movement is switched off. The team dashboard and
   client portal (/app) keep their own behaviour. */
export function MotionDefaults({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const app = pathname === "/app" || pathname.startsWith("/app/");
  return <MotionConfig reducedMotion={app ? "user" : "always"}>{children}</MotionConfig>;
}
