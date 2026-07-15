import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF4DA",
        "cream-deep": "#FCE9BE",
        sunny: "#FFD23F",
        tangerine: "#FF8A3D",
        punch: "#FF4D3D",
        bubble: "#FF5C93",
        lime: "#5FC66B",
        grape: "#3A1B5A",
        ink: "#1B1512",
        sky: "#68C4E8",
        forest: "#1E7A3C",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        hero: ["var(--font-hero)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      boxShadow: {
        sticker: "3px 4px 0 0 rgba(27,21,18,1)",
        pop: "5px 6px 0 0 rgba(27,21,18,1)",
        chonk: "8px 10px 0 0 rgba(27,21,18,1)",
        "pop-sunny": "6px 7px 0 0 #FFD23F",
        "pop-bubble": "6px 7px 0 0 #FF5C93",
      },
      borderRadius: {
        blob: "42% 58% 63% 37% / 41% 44% 56% 59%",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        wobble: {
          "0%,100%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(4deg)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        spinslow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 26s linear infinite",
        "marquee-slow": "marquee 40s linear infinite",
        "marquee-reverse": "marquee-reverse 34s linear infinite",
        wobble: "wobble 2.4s ease-in-out infinite",
        floaty: "floaty 5s ease-in-out infinite",
        spinslow: "spinslow 22s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
