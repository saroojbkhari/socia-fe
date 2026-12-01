import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0B0C10", color: "#FFFFFF" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <path d="M5 6.5 17 16M5 12.5 17 16M5 19.5 17 16M5 25.5 17 16" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.4" />
            <circle cx="5" cy="6.5" r="2" fill="#FFFFFF" />
            <circle cx="5" cy="12.5" r="2" fill="#FFFFFF" />
            <circle cx="5" cy="19.5" r="2" fill="#FFFFFF" />
            <circle cx="5" cy="25.5" r="2" fill="#FFFFFF" />
            <rect x="15.5" y="8.5" width="15" height="15" rx="4.5" fill="#5048E5" />
            <circle cx="23" cy="16" r="2.4" fill="#FFFFFF" />
          </svg>
          <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -2 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -3, marginTop: 56 }}>
          <span>All your socials.</span>
          <span style={{ display: "flex" }}>
            One workspace<span style={{ color: "#5048E5" }}>.</span>
          </span>
        </div>
        <div style={{ fontSize: 30, marginTop: 40, color: "#B4B9C4" }}>Publish, schedule, reply and collaborate across every social channel.</div>
      </div>
    ),
    size,
  );
}
