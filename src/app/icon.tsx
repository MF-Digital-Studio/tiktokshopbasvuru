import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#07070c", borderRadius: 14 }}>
        <svg width="64" height="64" viewBox="0 0 40 40">
          <path d="M9 8v22l19-11Z" fill="#25f4ee" />
          <path d="M14 11v22l19-11Z" fill="#fe2c55" />
        </svg>
      </div>
    ),
    size,
  );
}
