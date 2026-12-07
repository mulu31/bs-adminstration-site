import { ImageResponse } from "next/og";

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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #084c32 0%, #0d2b1f 65%, #121614 100%)",
          color: "#f7f5ef",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "9999px",
              background: "#efeae0",
              border: "3px solid #c69a52",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#084c32",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            B
          </div>
          <span
            style={{
              fontSize: "22px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#c69a52",
              fontFamily: "sans-serif",
            }}
          >
            Bishoftu · Oromia · Ethiopia
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <h1
            style={{
              fontSize: "64px",
              lineHeight: 1.1,
              margin: 0,
              fontWeight: 700,
            }}
          >
            Bishoftu City Administration
          </h1>
          <p
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              margin: 0,
              color: "#d4ddd5",
              fontFamily: "sans-serif",
              maxWidth: "900px",
            }}
          >
            A City of Culture, Nature and Opportunity — Identity, Governance,
            Development, and Tourism.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(198, 154, 82, 0.35)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#c69a52",
            fontFamily: "sans-serif",
          }}
        >
          <span>English · አማርኛ · Afaan Oromoo</span>
          <span>bishoftu.gov.et</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
