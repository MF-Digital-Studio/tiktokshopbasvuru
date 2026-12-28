import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "TikTok Shop Başvuru";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#07070c", color: "#f6f6f9", borderLeft: "24px solid #25f4ee", borderRight: "24px solid #fe2c55" }}>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, textShadow: "-6px 0 #25f4ee, 6px 0 #fe2c55" }}>TikTok Shop Başvuru</div>
        <div style={{ display: "flex", fontSize: 44, marginTop: 36 }}>Ürünün mü var, videoların mı? Sahne senin.</div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 48, color: "#a5a5b6" }}>Bağımsız başvuru sitesi · tiktokshopbasvuru.com</div>
      </div>
    ),
    size,
  );
}
