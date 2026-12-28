import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "TikTok Shop Başvuru";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px", background: "#ffffff", color: "#161823" }}>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700 }}>TikTok Shop başvurusu</div>
        <div style={{ display: "flex", alignSelf: "flex-start", marginTop: 24, padding: "22px 36px", borderRadius: 40, fontSize: 38, background: "#f4f4f6", color: "#161823" }}>Selam, TikTok Shop’ta ne yapmak istiyorsun?</div>
        <div style={{ display: "flex", alignSelf: "flex-end", marginTop: 24, padding: "22px 36px", borderRadius: 40, fontSize: 38, background: "#fe2c55", color: "#161823" }}>Ürünümü satacağım</div>
        <div style={{ display: "flex", alignSelf: "flex-end", marginTop: 24, padding: "22px 36px", borderRadius: 40, fontSize: 38, background: "#25f4ee", color: "#161823" }}>Video çekeceğim</div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 24, color: "#5f606c" }}>Bağımsız başvuru sitesi · tiktokshopbasvuru.com</div>
      </div>
    ),
    size,
  );
}
