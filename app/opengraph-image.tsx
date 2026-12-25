import { ImageResponse } from "next/og";

/* Default share image for every page that does not set its own (editorial system: white page,
   forest ink, sage band, lime only on the button shape). */
export const alt = "Jadeed Solutions: business growth and technology partner for service businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: "72px 80px", color: "#0b1f10", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "#143c1f", display: "flex", alignItems: "center", justifyContent: "center", color: "#ffffff", fontSize: 26 }}>J</div>
          <div style={{ fontSize: 30 }}>Jadeed Solutions</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 68, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 960 }}>We build the systems. You build the business.</div>
          <div style={{ fontSize: 30, color: "#4a544a", maxWidth: 900 }}>Websites, SEO, social, software and AI for service businesses. No setup fee. No monthly retainer.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px solid #e3e7dc", paddingTop: 28 }}>
          <div style={{ fontSize: 26, color: "#2e7d3c" }}>jadeedsolutions.com</div>
          <div style={{ display: "flex", background: "#a6e22e", borderRadius: 10, padding: "14px 26px", fontSize: 26 }}>Apply for a Growth Partnership</div>
        </div>
      </div>
    ),
    size,
  );
}
