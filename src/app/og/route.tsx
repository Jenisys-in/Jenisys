import { ImageResponse } from "next/og";
import { ogContent } from "@/lib/og";
import { OG_FONT } from "@/lib/og-font";

const font = Uint8Array.from(atob(OG_FONT), (c) => c.charCodeAt(0)).buffer;

// 1200×630 social card in the brand: Night ground, ribbon of light, title, wordmark.
export function GET(req: Request) {
  const path = new URL(req.url).searchParams.get("path") || "";
  const { kicker, title } = ogContent(path);
  const size = title.length > 80 ? 60 : title.length > 52 ? 70 : 86;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#050a1c", color: "#edf2ff", padding: 72, fontFamily: "Bricolage", position: "relative" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <defs>
            <linearGradient id="g" gradientUnits="userSpaceOnUse" x1="500" y1="0" x2="1200" y2="0">
              <stop offset="0" stopColor="#1b2aa0" stopOpacity="0" />
              <stop offset="0.5" stopColor="#4c8dff" />
              <stop offset="1" stopColor="#14e2f9" />
            </linearGradient>
          </defs>
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M 480 ${640 + i * 5} C 760 ${600 - i * 13}, 820 ${120 + i * 22}, 1210 ${30 + i * 11}`} fill="none" stroke="url(#g)" strokeWidth="2" strokeOpacity={0.75 - i * 0.045} />
          ))}
        </svg>
        <div style={{ display: "flex", fontSize: 30, color: "#14e2f9" }}>{kicker}</div>
        <div style={{ display: "flex", fontSize: size, lineHeight: 1.04, letterSpacing: "-0.025em", maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 32 }}>
          <div style={{ display: "flex" }}>Jenisys</div>
          <div style={{ display: "flex", color: "#98a5c9" }}>jenisys.in</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Bricolage", data: font, weight: 700, style: "normal" }] }
  );
}
