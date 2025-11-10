// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  // C'est la ligne qui dit à Tailwind de scanner vos fichiers "app"
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;