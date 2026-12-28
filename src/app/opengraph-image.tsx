import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "TikTok Shop Başvuru";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", color: "#0c0c0d" }}>
        <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "0 80px", fontSize: 130, fontWeight: 700, background: "#fe2c55" }}>SATACAĞIM</div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "0 80px", fontSize: 130, fontWeight: 700, background: "#25f4ee" }}>ÇEKECEĞİM</div>
        <div style={{ display: "flex", padding: "28px 80px", fontSize: 30 }}>TikTok Shop Başvuru · bağımsız başvuru sitesi</div>
      </div>
    ),
    size,
  );
}
