import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#080d18", panel: "#111a2b", line: "#243149", mint: "#78e0c0" } } },
  plugins: [],
};
export default config;
