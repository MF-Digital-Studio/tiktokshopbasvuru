import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#161823", borderRadius: 16 }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: "#fe2c55" }} />
        <div style={{ width: 18, height: 18, borderRadius: 9, background: "#25f4ee" }} />
      </div>
    ),
    size,
  );
}
