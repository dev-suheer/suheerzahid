import { ImageResponse } from "next/og";

// Link-preview card shown when the site URL is pasted into WhatsApp,
// LinkedIn, Slack, X, email, etc. Rendered to a static PNG at build time.
export const alt = "Suheer Zahid | Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CYAN = "#22d3ee";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0a0c11",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(34,211,238,0.16), transparent 45%), radial-gradient(circle at 90% 90%, rgba(168,85,247,0.12), transparent 45%)",
          color: "#f2f2f2",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 24,
            color: "#a3a3a3",
          }}
        >
          <div
            style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#22c55e" }}
          />
          Available for new projects
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            Suheer Zahid
          </div>
          <div style={{ marginTop: 24, fontSize: 40, color: CYAN }}>
            Full Stack Developer
          </div>
          <div style={{ marginTop: 20, fontSize: 28, color: "#a3a3a3", maxWidth: 900 }}>
            Web apps, mobile experiences and admin panels with React, Next.js and Node.js.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#737373",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 28,
          }}
        >
          <span>suheerzahid.com</span>
          <span>Lahore, Pakistan</span>
        </div>
      </div>
    ),
    size
  );
}
