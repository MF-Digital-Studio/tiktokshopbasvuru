import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#14372c" }}>
        <div style={{ width: 42, height: 36, display: "flex", justifyContent: "center", background: "#d9b98c" }}>
          <div style={{ width: 10, height: 36, background: "#e8542a" }} />
        </div>
      </div>
    ),
    size,
  );
}
