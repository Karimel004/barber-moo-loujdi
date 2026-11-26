import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Barber Moo Loujdi — Chez vous, le style vient à vous";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0A",
          border: "6px solid #D4AF37",
          padding: "56px 64px",
          color: "#F5F3EF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: 4,
              color: "#D4AF37",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            BARBER MOO LOUJDI
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#D4AF37",
              border: "1px solid rgba(212, 175, 55, 0.5)",
              borderRadius: 999,
              padding: "8px 20px",
            }}
          >
            Île-de-France · 75 · 77 · 78 · 91 · 92 · 93 · 94 · 95
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#F5F3EF",
            }}
          >
            Chez vous, le style vient à vous
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#A3A3A3",
              lineHeight: 1.4,
            }}
          >
            Coiffeur à domicile pour artistes &amp; rappeurs marocains · Déplacement inclus
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262626",
            paddingTop: 24,
            fontSize: 22,
            color: "#D4AF37",
            fontWeight: 600,
          }}
        >
          <span>Coupe 30 € · Coupe + Barbe 35 € · Couleurs 60 €</span>
          <span>barber-moo-loujdi.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}