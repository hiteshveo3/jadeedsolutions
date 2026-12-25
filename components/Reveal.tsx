import { type ReactNode } from "react";

/* Content appears in place. The editorial system has no scroll-triggered reveals (owner, 8 Dec 2026);
   `delay` is kept so existing call sites keep compiling. */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
