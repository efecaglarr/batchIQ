import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Industrial light palette: paper ground, graphite ink, signal amber.
        paper: "#F7F6F2",
        panel: "#FFFFFF",
        ink: {
          DEFAULT: "#1C2321",
          soft: "#4A544F",
          faint: "#79847E",
        },
        line: {
          DEFAULT: "#D9D7CF",
          strong: "#B8B5AA",
        },
        signal: {
          DEFAULT: "#C2410C",
          deep: "#9A3412",
          tint: "#FDF0E7",
        },
        accept: {
          DEFAULT: "#1A7A4A",
          tint: "#E8F4ED",
        },
        reject: {
          DEFAULT: "#B42318",
          tint: "#FDECEA",
        },
      },
      fontFamily: {
        heading: ["var(--font-archivo)", "system-ui", "sans-serif"],
        body: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
