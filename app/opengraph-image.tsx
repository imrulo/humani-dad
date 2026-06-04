import { ImageResponse } from "next/og";

export const alt = "humani.dad — Dominio premium en venta";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #042f2e 0%, #0f766e 50%, #115e59 100%)",
          color: "#faf8f5",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          humani.dad
        </div>
        <div style={{ fontSize: 32, marginTop: 16, opacity: 0.9 }}>
          La esencia de la humanidad — Dominio premium
        </div>
      </div>
    ),
    { ...size },
  );
}
