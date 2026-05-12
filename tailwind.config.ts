import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
        naskh: ["Noto Naskh Arabic", "serif"],
        amiri: ["Amiri", "serif"],
      },
      colors: {
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E8C96A",
          dark: "#A67C3C",
          muted: "rgba(201,168,76,0.3)",
        },
        deep: "#1A0A2E",
        dark: "#0D0D0D",
        surface: "rgba(255,255,255,0.05)",
        "surface-hover": "rgba(255,255,255,0.08)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #A67C3C 0%, #E8C96A 50%, #A67C3C 100%)",
        "gold-gradient-h": "linear-gradient(90deg, #A67C3C 0%, #E8C96A 50%, #A67C3C 100%)",
        "hero-radial": "radial-gradient(ellipse at 60% 0%, #2A0F4E 0%, #1A0A2E 40%, #0D0D0D 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(255,255,255,0.03) 100%)",
      },
      boxShadow: {
        "gold-glow": "0 0 20px rgba(201,168,76,0.25), 0 0 40px rgba(201,168,76,0.1)",
        "gold-sm": "0 0 10px rgba(201,168,76,0.2)",
        "card": "0 4px 24px rgba(0,0,0,0.4)",
        "card-hover": "0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(201,168,76,0.15)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "shimmer": "shimmer 2s linear infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(201,168,76,0.2)" },
          "50%": { boxShadow: "0 0 25px rgba(201,168,76,0.5)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
