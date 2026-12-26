import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "TikTok Shop Başvuru";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#d9b98c" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 960, padding: 64, background: "#fffaf0", border: "6px solid #14372c", color: "#14372c" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700 }}>TikTok Shop Başvuru</div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 24, color: "#e8542a" }}>Başvurunu paketle, yola çıkaralım.</div>
          <div style={{ display: "flex", fontSize: 26, marginTop: 40 }}>Bağımsız başvuru sitesi · tiktokshopbasvuru.com</div>
        </div>
      </div>
    ),
    size,
  );
}
