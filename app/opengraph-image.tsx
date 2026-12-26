import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Blanco Advisory | Nathan White";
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
          padding: "72px",
          backgroundColor: "#F2F4F6",
          color: "#0B1B26",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 88% 82%, #DCE5EA 0%, #F2F4F6 60%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <span
            style={{
              fontSize: "22px",
              color: "#1C7896",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Blanco Advisory
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#0B1B26",
            }}
          >
            AI can recommend your business.
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#1C7896",
            }}
          >
            But is it getting you right?
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#344957",
              lineHeight: 1.4,
              marginTop: "8px",
            }}
          >
            Nathan White · AI visibility assessments, websites, technology and automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "20px",
            color: "#5B7282",
          }}
        >
          <span>BLANCOADVISORY.COM</span>
          <span>Fontana, California</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
