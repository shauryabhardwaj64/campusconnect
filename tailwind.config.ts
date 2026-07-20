import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#071124",
        muted: "#64748b",
        soft: "#f5f7fb"
      },
      boxShadow: {
        smooth: "0 20px 50px rgba(15, 23, 42, 0.08)"
      }
    },
  },
  plugins: [],
};
export default config;
