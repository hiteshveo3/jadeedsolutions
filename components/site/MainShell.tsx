"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { hasOwnChrome } from "@/lib/own-chrome";

/**
 * The root layout's <main>. Routes with their own chrome (lib/own-chrome.ts) render their own
 * <main> between their own header and footer, so here they get no wrapper at all: one header,
 * one main, one footer, no nested landmarks. Every other route is unchanged.
 */
export function MainShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  if (hasOwnChrome(pathname)) return <>{children}</>;
  // "site-main" switches on the card surface rules (globals.css); dashboards and own-palette routes stay out.
  const publicPage = !/^\/(app|go-independent|course-practice|design-lab)(\/|$)/.test(pathname);
  return <main className={publicPage ? "site-main" : undefined}>{children}</main>;
}
