import localFont from "next/font/local";
import "./go-independent.css";

/* Go Independent only: Manrope and the Naqsha tokens are scoped to this wrapper, so no
   other page's typography or styling changes. Self-hosted (latin variable file from Google
   Fonts, OFL) because next/font/google once failed on Vercel (2026-10-19). */
const manrope = localFont({
  src: "../fonts/manrope-latin-var.woff2",
  weight: "400 700",
  variable: "--font-gi",
  display: "swap",
});

export default function GoIndependentLayout({ children }: { children: React.ReactNode }) {
  return <div className={`gi-root ${manrope.variable}`}>{children}</div>;
}
