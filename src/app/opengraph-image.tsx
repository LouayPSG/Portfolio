import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          backgroundColor: "#090a0c",
          color: "#f5f5f5",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 82% 12%, rgba(197,244,103,0.16), transparent 45%), radial-gradient(circle at 8% 92%, rgba(100,139,255,0.12), transparent 45%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", gap: 5 }}>
            <div style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: "#c5f467" }} />
            <div style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: "#c5f467", opacity: 0.55 }} />
            <div style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: "#648bff", opacity: 0.8 }} />
          </div>
          <div style={{ fontSize: 22, letterSpacing: 5, textTransform: "uppercase", color: "#92929b" }}>
            Business Intelligence / Data Analytics
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 104, lineHeight: 0.98, letterSpacing: -4, textTransform: "uppercase" }}>
            Data Beyond
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
            <div style={{ fontSize: 104, lineHeight: 0.98, letterSpacing: -4, textTransform: "uppercase" }}>
              Numbers
            </div>
            <div style={{ width: 20, height: 20, borderRadius: 999, backgroundColor: "#c5f467", marginBottom: 12 }} />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(245,245,245,0.16)",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 30 }}>{site.name}</div>
            <div style={{ fontSize: 20, color: "#92929b", letterSpacing: 2 }}>
              {site.role}
            </div>
          </div>
          <div style={{ fontSize: 18, color: "#92929b", letterSpacing: 3, textTransform: "uppercase" }}>
            Portfolio
          </div>
        </div>
      </div>
    ),
    size,
  );
}
