import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#6C47F5", dark: "#5030D0", soft: "#EEE9FF" },
        ink: "#14122E",
        lilac: "#F4F1FF",
        mint: "#DDF5EA",
        peach: "#FFE6D5",
        muted: "#4A4766",
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"] },
      keyframes: {
        float: { "50%": { transform: "translateY(-12px)" } },
        drift: { "50%": { transform: "translate(50px,-40px) scale(1.15)" } },
        spin3d: { to: { transform: "rotateX(-25deg) rotateY(360deg)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        shine: { "0%,55%": { left: "-60%" }, "100%": { left: "140%" } },
        hue: { to: { backgroundPosition: "300% 0" } },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        spin3d: "spin3d 14s linear infinite",
        bob: "float 5s ease-in-out infinite",
        drift: "drift 16s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        shine: "shine 3.6s ease-in-out infinite",
        hue: "hue 7s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
