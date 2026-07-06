/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium light system — white canvas, neutral grays, single blue accent.
        bg: "#ffffff",        // primary background
        surface: "#fafafa",   // secondary background / tinted bands
        card: "#ffffff",      // cards
        border: "#e5e7eb",    // hairline borders
        ink: "#111827",       // primary text
        muted: "#6b7280",     // secondary text
        // Tints reused for bands & dividers.
        paper: "#fafafa",
        stone: "#e5e7eb",
        // Accent = blue. `sage` kept as an alias so existing usages become blue.
        sage: "#2563eb",
        brand: {
          DEFAULT: "#2563eb",
          dark: "#1d4ed8",
        },
        accent: {
          DEFAULT: "#2563eb",
          soft: "#3b82f6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        // Subtle, neutral elevation — premium and quiet.
        soft: "0 1px 2px rgba(17,24,39,0.04), 0 1px 3px rgba(17,24,39,0.06)",
        lift: "0 4px 12px rgba(17,24,39,0.06), 0 12px 28px rgba(17,24,39,0.08)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};
