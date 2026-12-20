import { ImageResponse } from "next/og";

export const alt = "Omar Reda — I used to build buildings. Now I build software.";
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
          background: "#f6f3ec",
          color: "#171614",
          padding: "64px",
          border: "16px solid #e3dcd0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, color: "#5c564e" }}>
          <span>OMARREDA.DEV</span>
          <span>SHEET A-001</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2 }}>I used to build buildings.</span>
          <span style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2, color: "#c4491d" }}>Now I build software.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
          <span>Omar Reda · Senior Full Stack Developer</span>
          <span style={{ color: "#5c564e" }}>React · Node.js · TypeScript</span>
        </div>
      </div>
    ),
    size,
  );
}
