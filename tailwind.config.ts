import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"] ,
  theme: {
    extend: {
      colors: {
        glass: {
          900: "rgba(10, 10, 10, 0.65)",
          700: "rgba(17, 17, 17, 0.45)",
        },
        // 8-bit Retro Palette
        retro: {
          bg: "#0a0e27",      // Deep space blue
          surface: "#1a1f3a", // Darker surface
          panel: "#252d47",   // Panel background
          border: "#3a4563",  // Border color
          
          // Neon colors
          magenta: "#ff00ff",
          cyan: "#00ffff",
          yellow: "#ffff00",
          lime: "#00ff00",
          orange: "#ff8800",
          purple: "#8800ff",
          pink: "#ff0088",
          skyblue: "#00ffff",
          
          // Softer variants for text
          text: {
            bright: "#ffffff",
            primary: "#e0e8ff",
            secondary: "#a0a8c8",
            muted: "#707090",
          },
        },
      },
      fontFamily: {
        retro: ["'Press Start 2P'", "monospace"],
        pixel: ["'VT323'", "monospace"],
      },
      boxShadow: {
        "neon-magenta": "0 0 10px rgba(255, 0, 255, 0.5), inset 0 0 10px rgba(255, 0, 255, 0.1)",
        "neon-cyan": "0 0 10px rgba(0, 255, 255, 0.5), inset 0 0 10px rgba(0, 255, 255, 0.1)",
        "neon-lime": "0 0 10px rgba(0, 255, 0, 0.5), inset 0 0 10px rgba(0, 255, 0, 0.1)",
        "pixel-lg": "4px 4px 0px rgba(0, 0, 0, 0.5)",
        "pixel-sm": "2px 2px 0px rgba(0, 0, 0, 0.3)",
      },
      animation: {
        "scanlines": "scanlines 0.15s linear infinite",
        "scanlines-slow": "scanlines 0.3s linear infinite",
        "glitch": "glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite",
        "flicker": "flicker 0.15s infinite alternate",
        "pulse-neon": "pulse-neon 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pixel-bounce": "pixel-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite",
        "rotate-pixel": "rotate-pixel 2s linear infinite",
      },
      keyframes: {
        scanlines: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 2px" },
        },
        glitch: {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
          "100%": { transform: "translate(0)" },
        },
        flicker: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0.7" },
        },
        "pulse-neon": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        "pixel-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "rotate-pixel": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      backgroundImage: {
        scanlines: "linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, 0.05) 25%, rgba(0, 0, 0, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, 0.05) 75%, rgba(0, 0, 0, 0.05) 76%, transparent 77%, transparent)",
      },
    },
  },
  plugins: [],
} satisfies Config;
