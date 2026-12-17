import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // el cuerpo de los artículos se pinta desde src/lib/markdown.tsx
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dos clases de color. Los FIJOS no cambian nunca: `ink` (grafito),
        // `paper` (hormigón claro) y `accent` (cinta amarilla). Los
        // SEMÁNTICOS salen de variables CSS (globals.css) y dependen del tema:
        // la web pública va en grafito y el panel /admin en claro
        // (data-theme="light"). Para texto claro sobre un bloque grafito o
        // amarillo se usa un fijo (`text-paper`, `text-ink`), no un semántico.
        ink: "#16181B",
        paper: "#ECEDEA",
        accent: "#FFC20E", // cinta: botones, una fila destacada y el cierre
        "accent-hover": "#F2B400",
        "accent-soft": "#E0A800",
        go: "#1E9E5A", // andon verde: automatizado
        stop: "#D7392B", // andon rojo: manual / parado
        background: "rgb(var(--c-background) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        "surface-2": "rgb(var(--c-surface-2) / <alpha-value>)",
        card: "rgb(var(--c-card) / <alpha-value>)",
        border: "rgb(var(--c-border) / <alpha-value>)",
        foreground: "rgb(var(--c-foreground) / <alpha-value>)",
        "foreground-muted": "rgb(var(--c-foreground-muted) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        // texto e iconos de acento: amarillo sobre grafito, ámbar oscuro sobre
        // claro (el amarillo no llega a 4.5:1 sobre el hormigón)
        "accent-text": "rgb(var(--c-accent-text) / <alpha-value>)",
        "go-text": "rgb(var(--c-go-text) / <alpha-value>)",
        "stop-text": "rgb(var(--c-stop-text) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        // sin sombras decorativas: el mundo es plano. Se conservan los nombres
        // porque el panel admin los usa.
        glow: "0 1px 0 0 rgba(22,24,27,0.08)",
        "glow-sm": "0 1px 0 0 rgba(22,24,27,0.08)",
        glass: "0 1px 0 0 rgba(22,24,27,0.08)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "aurora-1": "aurora1 18s ease-in-out infinite",
        "aurora-2": "aurora2 22s ease-in-out infinite",
        "aurora-3": "aurora3 26s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "glow-pulse": "glowPulse 4s ease-in-out infinite",
        "ping-slow": "pingSlow 3.2s cubic-bezier(0, 0, 0.2, 1) infinite",
        marquee: "marquee 36s linear infinite",
      },
      keyframes: {
        pingSlow: {
          "0%": { transform: "translate(-50%, -50%) scale(0.85)", opacity: "0.5" },
          "80%, 100%": { transform: "translate(-50%, -50%) scale(1.7)", opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        aurora1: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(8%,12%) scale(1.25)" },
        },
        aurora2: {
          "0%, 100%": { transform: "translate(0,0) scale(1.1)" },
          "50%": { transform: "translate(-12%,8%) scale(1)" },
        },
        aurora3: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(10%,-10%) scale(1.2)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
