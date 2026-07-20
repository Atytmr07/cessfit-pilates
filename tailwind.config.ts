import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F3EEE6",
        surface: "#FBF8F3",
        greige: "#E7E0D5",
        ink: "#1A1712",
        taupe: "#7A7266",
        sage: "#8A9A82",
        inkblock: "#211D17",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        script: ["var(--font-parisienne)", "cursive"],
        body: ["var(--font-mulish)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        atelier: "28px",
      },
      boxShadow: {
        atelier: "0 24px 60px -30px rgba(26,23,18,0.15)",
      },
      letterSpacing: {
        label: "0.35em",
        nav: "0.3em",
      },
    },
  },
  plugins: [],
};

export default config;
