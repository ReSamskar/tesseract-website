import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tesseract: {
          base: "#0A0A0F",
          section: "#10091A",
          alternate: "#080D1A",
          violet: "#7B2FFF",
          cyan: "#00F0FF",
          gold: "#FFD700",
          white: "#FFFFFF",
          muted: "#A0A0B0",
          highlight: "#7B2FFF",
          glass: "rgba(16, 9, 26, 0.54)",
          border: "rgba(123, 47, 255, 0.2)",
        },
        background: {
          base: "#0A0A0F",
          section: "#10091A",
          alternate: "#080D1A",
          elevated: "rgba(16, 9, 26, 0.72)",
          glass: "rgba(16, 9, 26, 0.54)",
        },
        accent: {
          violet: "#7B2FFF",
          cyan: "#00F0FF",
          gold: "#FFD700",
        },
        text: {
          primary: "#FFFFFF",
          muted: "#A0A0B0",
          highlight: "#7B2FFF",
        },
        border: {
          violet: "rgba(123, 47, 255, 0.2)",
          "violet-strong": "rgba(123, 47, 255, 0.42)",
          cyan: "rgba(0, 240, 255, 0.22)",
          gold: "rgba(255, 215, 0, 0.24)",
        },
        violet: {
          DEFAULT: "#7B2FFF",
          glow: "rgba(123, 47, 255, 0.34)",
        },
        cyan: {
          DEFAULT: "#00F0FF",
          glow: "rgba(0, 240, 255, 0.3)",
        },
        gold: {
          DEFAULT: "#FFD700",
          glow: "rgba(255, 215, 0, 0.28)",
        },
      },
      fontFamily: {
        heading: ['"Clash Display"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        numbers: ['"Space Grotesk"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        clash: ['"Clash Display"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        inter: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        space: ['"Space Grotesk"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "glow-violet":
          "0 0 28px rgba(123, 47, 255, 0.34), 0 0 72px rgba(123, 47, 255, 0.18)",
        "glow-cyan":
          "0 0 28px rgba(0, 240, 255, 0.3), 0 0 72px rgba(0, 240, 255, 0.16)",
        "glow-gold":
          "0 0 28px rgba(255, 215, 0, 0.28), 0 0 72px rgba(255, 215, 0, 0.14)",
      },
      backgroundImage: {
        "aurora-mesh":
          "radial-gradient(circle at 18% 18%, rgba(123, 47, 255, 0.4) 0, transparent 32%), radial-gradient(circle at 82% 12%, rgba(0, 240, 255, 0.28) 0, transparent 30%), radial-gradient(circle at 50% 88%, rgba(255, 215, 0, 0.16) 0, transparent 34%), linear-gradient(135deg, #0A0A0F 0%, #10091A 48%, #080D1A 100%)",
        "aurora-mesh-soft":
          "radial-gradient(circle at 20% 20%, rgba(123, 47, 255, 0.24) 0, transparent 34%), radial-gradient(circle at 78% 24%, rgba(0, 240, 255, 0.18) 0, transparent 30%), radial-gradient(circle at 48% 82%, rgba(255, 215, 0, 0.1) 0, transparent 36%), linear-gradient(135deg, #0A0A0F 0%, #10091A 50%, #080D1A 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
