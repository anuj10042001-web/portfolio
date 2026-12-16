import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0b0d10", 2: "#12151a", 3: "#1a1e25" },
        line: "rgba(255,255,255,0.08)",
        accent: { DEFAULT: "#c6f36b", soft: "rgba(198,243,107,0.12)" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { wrap: "1180px" },
    },
  },
  plugins: [],
};
export default config;
