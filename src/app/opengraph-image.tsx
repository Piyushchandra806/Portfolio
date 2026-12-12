import { ImageResponse } from "next/og"
import { SITE_CONFIG } from "@/config/site"

export const alt = `${SITE_CONFIG.displayName} – ${SITE_CONFIG.title}`

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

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
          padding: "72px 84px",
          background: "#FFFFFF",
          color: "#111111",
          fontFamily: "sans-serif",
          border: "1px solid #EAEAEA",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.18em",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "9999px",
                background: "#2563EB",
              }}
            />
            <span>{SITE_CONFIG.brandName}</span>
          </div>
          <span
            style={{
              fontSize: 18,
              color: "#777777",
            }}
          >
            {SITE_CONFIG.contact.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
            }}
          >
            {SITE_CONFIG.displayName}
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 500,
              color: "#2563EB",
              letterSpacing: "-0.02em",
            }}
          >
            {SITE_CONFIG.title}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#777777",
              maxWidth: "880px",
              lineHeight: 1.45,
            }}
          >
            {SITE_CONFIG.description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #EAEAEA",
            paddingTop: "28px",
            fontSize: 18,
            color: "#777777",
          }}
        >
          <span>Next.js · TypeScript · React · Node.js · MongoDB</span>
          <span>{SITE_CONFIG.contact.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
