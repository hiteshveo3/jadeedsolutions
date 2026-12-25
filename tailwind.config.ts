import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

/* Every whole-number opacity (white/12, white/72 …) — pages use many values off
   Tailwind's default scale, which otherwise generate no CSS at all. */
const opacity = Object.fromEntries(Array.from({ length: 101 }, (_, i) => [String(i), String(i / 100)]));

/* Editorial palette everywhere (owner, 8 Dec 2026; replaced the 17 Nov Jadeed Marketing palette):
   white page, sage #f4f6ef / #e6ecdc, line #e3e7dc, ink #0b1f10, lime #a6e22e on primary buttons only.
   The old dark pages are full of "white" utilities (text-white, bg-white/[0.06], border-white/[0.08]).
   Rather than touch every one, "white" is now a variable that holds INK, so text-white is ink text,
   bg-white/[0.06] is a faint ink tint and border-white/[0.08] is a hairline. Real white is #ffffff. */
const WHITE = "rgb(var(--w) / <alpha-value>)";
const INK = "#0b1f10";
/* Text keeps a little more weight than fills: text-white/50 on dark was readable, 50% ink on paper is not. */
const textWhite = ({ opacityValue }: { opacityValue?: string }) =>
  opacityValue === undefined ? "rgb(var(--w))" : `rgb(var(--w) / calc(0.35 + ${opacityValue} * 0.65))`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      opacity,
      /* A missing border colour falls back to a faint line, never light grey. */
      borderColor: { DEFAULT: "#e3e7dc" },
      textColor: { white: textWhite as unknown as string },
      placeholderColor: { white: textWhite as unknown as string },
      fontSize: {
        xs: ["12px", { lineHeight: "1.5" }],
        sm: ["13px", { lineHeight: "1.5" }],
        base: ["15px", { lineHeight: "1.6" }],
        md: ["16px", { lineHeight: "1.6" }],
        lg: ["18px", { lineHeight: "1.5" }],
        xl: ["20px", { lineHeight: "1.4" }],
        "2xl": ["24px", { lineHeight: "1.3" }],
        "3xl": ["30px", { lineHeight: "1.2" }],
        "4xl": ["38px", { lineHeight: "1.15" }],
        "5xl": ["48px", { lineHeight: "1.1" }],
        "6xl": ["58px", { lineHeight: "1.08" }],
      },
      // Full-dark brand system (owner, 2026-10-04): every section sits on the
      // brand radial gradient; lime is the only accent. Old token names are
      // remapped so pages that still use them render correctly on dark.
      /* Editorial system (owner, 8 Dec 2026): the "Beyond Google" article is the master reference.
         White page, forest ink #0b1f10, sage #e6ecdc for quiet surfaces and active states, deep
         green #2e7d3c for accents and data, forest #143c1f for dark bands. Lime #a6e22e is ONLY the
         primary action button (hover #98d420); every old lime tint now resolves to sage. */
      colors: {
        white: WHITE,
        forest: { glow: "#f4f6ef", DEFAULT: "#ffffff", deep: "#143c1f" },
        neon: { DEFAULT: "#a6e22e", hover: "#98d420", ink: INK },
        sage: { DEFAULT: "#e6ecdc", soft: "#f4f6ef", strong: "#d9e3cc", line: "#e3e7dc" },
        leaf: { DEFAULT: "#2e7d3c", dark: "#1f5a2c" },
        brand: {
          DEFAULT: "#a6e22e",
          dark: "#98d420",
          tint: "#e6ecdc",
          soft: "#d9e3cc",
          accent: "#2e7d3c",
          50: "#f4f6ef",
          100: "#e6ecdc",
          200: "#d9e3cc",
          300: "#c9d4c5",
          400: "#a6e22e",
          500: "#a6e22e",
          600: "#98d420",
          700: "#4a544a",
          800: "#2f3a2f",
          900: INK,
          950: INK,
        },
        surface: {
          canvas: "#f4f6ef",
          DEFAULT: "#f4f6ef",
          muted: "#f4f6ef",
          warm: "#f4f6ef",
          mint: "#e6ecdc",
          track: "#e3e7dc",
        },
        accent: {
          light: "#e6ecdc",
          400: "#d9e3cc",
          500: "#2e7d3c",
          600: "#1f5a2c",
        },
        ink: {
          DEFAULT: INK,
          muted: "#4a544a",
          faint: "#5a6156",
          soft: "#2f3a2f",
        },
        js: {
          bg: "#ffffff",
          dark: INK,
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sticker: ["var(--font-display)", "system-ui", "sans-serif"],
        roobert: ["Roobertvf", "Arial", "sans-serif"],
        hand: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        scroll: "scroll 30s linear infinite",
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
      },
      // Brand rule: no shadows anywhere. Every shadow utility resolves to none.
      boxShadow: {
        sm: "none",
        DEFAULT: "none",
        md: "none",
        lg: "none",
        xl: "none",
        "2xl": "none",
        inner: "none",
        soft: "none",
        glow: "none",
      },
      backgroundImage: {
        "brand-grad": "linear-gradient(#ffffff, #ffffff)",
        "grid-faint":
          "linear-gradient(to right, rgba(11,31,16,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,31,16,0.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [typography],
};

export default config;
