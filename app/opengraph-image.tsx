import { ImageResponse } from "next/og";
import { siteConfig } from "../src/lib/site";

export const alt = siteConfig.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          background:
            "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.30), transparent 28%), radial-gradient(circle at 80% 15%, rgba(45,212,191,0.28), transparent 24%), linear-gradient(135deg, #020817 0%, #071126 55%, #0b1b31 100%)",
          color: "#f8fafc",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#a5f3fc",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "58px",
              height: "58px",
              borderRadius: "18px",
              border: "1px solid rgba(103,232,249,0.45)",
              background: "rgba(34,211,238,0.12)",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            ST
          </div>
          Software / Infra / AI
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "920px" }}>
          <div style={{ fontSize: 74, lineHeight: 1.05, fontWeight: 700 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 34, lineHeight: 1.35, color: "#cbd5e1" }}>
            Backend systems, infrastructure discipline, and deployable AI products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#94a3b8",
          }}
        >
          <div>{siteConfig.url.replace("https://", "")}</div>
          <div>{siteConfig.location}</div>
        </div>
      </div>
    ),
    size
  );
}

