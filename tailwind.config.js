/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        thor: {
          storm: "#070B14",      // Deep Asgardian storm sky
          deep: "#04070D",       // Void cosmos base
          armor: "#0E1626",      // Uru chestplate / card surface
          hover: "#152136",      // Brushed Uru steel
          uru: "#94A3B8",        // Uru steel muted
          silver: "#E2E8F0",     // Asgardian silver trim
          lightning: "#38BDF8",  // Mjölnir electric cyan
          arc: "#00E5FF",        // High-voltage plasma arc
          cape: "#DC2626",       // Thor's royal crimson cape
          darkCape: "#7F1D1D",   // Deep crimson shadow
          gold: "#F59E0B",       // Odinforce / armor gold trim
          worthy: "#4ADE80",     // Bifrost status emerald
        },
      },
      fontFamily: {
        display: ["'Cinzel'", "'Space Grotesk'", "serif"],
        tech: ["'Space Grotesk'", "system-ui", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      keyframes: {
        electricPulse: {
          "0%, 100%": {
            boxShadow: "0 0 15px rgba(56, 189, 248, 0.35), 0 0 35px rgba(0, 229, 255, 0.15)",
          },
          "50%": {
            boxShadow: "0 0 28px rgba(56, 189, 248, 0.75), 0 0 60px rgba(0, 229, 255, 0.35)",
          },
        },
        bifrostShimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        electricPulse: "electricPulse 2.6s ease-in-out infinite",
        bifrostShimmer: "bifrostShimmer 6s ease infinite",
      },
    },
  },
  plugins: [],
};
