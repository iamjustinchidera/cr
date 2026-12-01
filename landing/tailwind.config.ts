import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#3375BB", light: "#4F94E8", deep: "#1B4A7A" },
        ink: { DEFAULT: "#0A0E17", soft: "#141A26" },
      },
      fontFamily: {
        sf: ["var(--font-sf)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      borderRadius: { card: "22px", sheet: "30px", pill: "999px" },
      boxShadow: {
        glass: "0 1px 0 0 rgba(255,255,255,.14) inset, 0 20px 60px -20px rgba(0,0,0,.7)",
        lift: "0 24px 70px -24px rgba(0,0,0,.85)",
      },
      keyframes: {
        shimmer: { "0%": { transform: "translateX(-120%)" }, "100%": { transform: "translateX(120%)" } },
        breathe: { "0%,100%": { opacity: ".35", transform: "scale(.9)" }, "50%": { opacity: ".75", transform: "scale(1.08)" } },
        rise: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        shimmer: "shimmer 2.1s cubic-bezier(.4,0,.2,1) infinite",
        breathe: "breathe 3.4s ease-in-out infinite",
        rise: "rise .45s cubic-bezier(.16,1,.3,1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;
