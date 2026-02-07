import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F4C4C",
        primaryDark: "#0A3A3A",
        softBg: "#EFFFFF",
        muted: "#7A7A7A",
        card: "#FFFFFF",
      },
      borderRadius: {
        xl: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
