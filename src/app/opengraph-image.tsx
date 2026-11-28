import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const alt = `${site.name}: student builder, Bengaluru`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The share card: the commit line with three nodes, then name + ask.
export default function OpengraphImage() {
  const green = "#3cc48c";
  const node = (color: string, top: number) => (
    <div
      style={{
        position: "absolute",
        left: 106,
        top,
        width: 28,
        height: 28,
        borderRadius: 14,
        background: color,
        border: "6px solid #0b0f0d",
      }}
    />
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0f0d", position: "relative" }}>
        <div style={{ position: "absolute", left: 117, top: 0, width: 6, height: 630, background: green }} />
        {node(green, 130)}
        {node("#86aaf0", 300)}
        {node("#e3a25c", 450)}
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 200, marginTop: 110, color: "#e9eee9" }}>
          <div style={{ fontSize: 30, color: "#95a29a", fontFamily: "monospace" }}>git log --graph</div>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -3, marginTop: 10 }}>{site.name}</div>
          <div style={{ fontSize: 38, marginTop: 24, maxWidth: 880, lineHeight: 1.3 }}>{hero.lead}</div>
          <div style={{ fontSize: 32, marginTop: 30, color: green, fontWeight: 600 }}>Full-stack apps · AI · open source</div>
        </div>
      </div>
    ),
    size,
  );
}
