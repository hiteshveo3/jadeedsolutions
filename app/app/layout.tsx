import type { Metadata, Viewport } from "next";
import "./app.css";

/* The Jadeed Solutions dashboard and client portal (app.jadeedsolutions.com). Private: never indexed.
   The public site's header, footer and chat are left out here by components/site/SiteChrome.tsx.
   Look: app.css (owner, 22 Dec 2026: IHR Dream's app layout in Jadeed's colours and Satoshi). */
export const metadata: Metadata = {
  title: { default: "Jadeed", template: "%s · Jadeed" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f4f6ef" };

export default function SystemLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* Belt and braces on the app host, where paths have no /app prefix in the browser. */}
      <style>{"[data-site-chrome]{display:none!important}"}</style>
      <div data-app-shell style={{ display: "contents" }}>
        {children}
      </div>
    </>
  );
}
