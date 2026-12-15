import satori from "satori";
import { SITE } from "@/config";
import loadGoogleFonts from "../loadGoogleFont";
import mark from "./mark";

const ACCENT = "#f2b14c";

function buildStars(seedStr) {
  const count = 220;
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  const stars = [];
  for (let i = 0; i < count; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const x = seed % 1200;
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const y = seed % 630;
    const size = 1 + (seed % 4);
    const opacity = 0.35 + ((seed >> 3) % 55) / 100;
    stars.push({
      type: "div",
      props: {
        style: {
          position: "absolute",
          left: x + "px",
          top: y + "px",
          width: size + "px",
          height: size + "px",
          background: "#ffffff",
          opacity,
          borderRadius: "50%",
        },
      },
    });
  }
  return stars;
}


export default async () => {
  const stars = buildStars(SITE.title + SITE.desc);
  return satori(
    {
      type: "div",
      props: {
        style: {
          position: "relative",
          background: "linear-gradient(160deg,#121315,#1c1d20 65%,#26272b)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: 'IBM Plex Mono, ui-monospace, Menlo, "Cascadia Mono", monospace',
          color: "#ffffff",
        },
        children: [
          ...stars,
          {
            type: "div",
            props: {
              style: {
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                padding: "44px 64px 50px 64px",
                width: "1040px",
                height: "440px",
                border: `10px solid ${ACCENT}`,
                background: "#17181bf0",
                boxShadow: `0 8px 34px -10px ${ACCENT}55, 0 0 0 1px #ffffff10`,
                borderRadius: 30,
                gap: 40,
              },
              children: [
                // Row 1: small logo top-left
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 24,
                      fontSize: 62,
                      fontWeight: 800,
                    },
                    children: [mark(76, ACCENT), { type: "span", props: { children: "devbites" } }],
                  },
                },
                // Row 2: description full width, add extra top space (marginTop)
                {
                  type: "div",
                  props: {
                    style: {
                      marginTop: 12,
                      fontSize: 28,
                      lineHeight: 1.3,                      
                      letterSpacing: "-1.25px",
                      fontWeight: 800,
                      opacity: 0.9,
                      textAlign: "left",
                      maxHeight: 210,
                      overflow: "hidden",
                      display: "block",
                      letterSpacing: "-0.25px",
                    },
                    children: SITE.desc,
                  },
                },
                // Row 3: site title + favicon left-aligned
                {
                  type: "div",
                  props: {
                    style: {
                      marginTop: "auto",
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "flex-start",
                      gap: 14,
                      fontSize: 24,
                      fontWeight: 700,
                      letterSpacing: "-0.6px",
                      color: "#e5e7eb",
                      filter: "drop-shadow(0 2px 4px #00000066)",
                    },
                    children: [
                      {
                        type: "span",
                        props: {
                          style: { color: "#f1f5f9" },
                          children: SITE.title,
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: await loadGoogleFonts(SITE.title + SITE.desc + SITE.website),
    }
  );
};
