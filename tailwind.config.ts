import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mavie: {
          dark: "#003F7F",    // Bleu Foncé
          primary: "#005BAC", // Bleu Clair
          light: "#E3F2FD",   // Fond très clair
          yellow: "#FFCC00",  // Jaune
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(to bottom right, #003F7F, #005BAC)',
      },
    },
  },
  plugins: [],
};
export default config;