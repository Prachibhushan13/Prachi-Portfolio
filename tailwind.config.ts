import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#050008",
        ink: "#100017",
        neon: "#ff2fb3",
        hot: "#ff007f",
        blush: "#ff9edc",
        plasma: "#b800ff",
        cyan: "#18f7ff",
        blue: "#6f68ff",
        mint: "#70ffb8",
        pink: "#ff62d2",
        yellow: "#ffed75"
      },
      fontFamily: {
        display: ["var(--font-display)", "Orbitron", "ui-sans-serif"],
        body: ["var(--font-body)", "Inter", "ui-sans-serif"]
      },
      boxShadow: {
        neon: "0 0 28px rgba(255,47,179,.55)",
        cyan: "0 0 26px rgba(24,247,255,.45)",
        insetGlow: "inset 0 0 28px rgba(255,47,179,.18)"
      },
      backgroundImage: {
        "hud-grid":
          "linear-gradient(rgba(255,47,179,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(24,247,255,.08) 1px, transparent 1px)",
        "pink-radial": "radial-gradient(circle at center, rgba(255,47,179,.38), transparent 46%)"
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(650%)" }
        },
        pulseGlow: {
          "0%,100%": { opacity: ".55", filter: "blur(0px)" },
          "50%": { opacity: "1", filter: "blur(1px)" }
        },
        float: {
          "0%,100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-18px,0)" }
        }
      },
      animation: {
        scan: "scan 4s linear infinite",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
