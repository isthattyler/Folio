import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        primary: "var(--primary-color, #2563eb)",
        "primary-foreground": "var(--primary-foreground, #ffffff)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
