import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = "Joydip Ghosh — AI Full Stack Developer";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";
export const revalidate = 86_400;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#160D26",
          color: "#F7F2FF",
          fontFamily: "Arial, Helvetica, sans-serif"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "#160D26"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 52,
            border: "1px solid rgba(148,163,184,0.22)",
            borderRadius: 36
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 86,
            display: "flex",
            alignItems: "center",
            gap: 18
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #A78BFA",
              borderRadius: 18,
              background: "#241735",
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: -1
            }}
          >
            JG
          </div>
          <div
            style={{
              display: "flex",
              color: "#A78BFA",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 5,
              textTransform: "uppercase"
            }}
          >
            {siteConfig.domain}
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "132px 90px 90px"
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontWeight: 950,
              letterSpacing: -5,
              lineHeight: 0.95
            }}
          >
            JOYDIP GHOSH
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 32,
              fontSize: 42,
              fontWeight: 800,
              color: "#F7F2FF"
            }}
          >
            AI Full Stack Developer
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 34,
              fontWeight: 700,
              color: "#C9BED8"
            }}
          >
            Next.js • MERN • TypeScript
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 90,
            bottom: 82,
            display: "flex",
            width: 260,
            height: 260,
            borderRadius: 999,
            border: "1px solid #F87171",
            background:
              "#C51D3A"
          }}
        />
      </div>
    ),
    size
  );
}
