/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        f1: {
          black: "#ffffff",
          dark: "#f9fafb",
          card: "#ffffff",
          surface: "#f3f4f6",
          border: "#e5e7eb",
          text: "#111827",
          muted: "#6b7280",
          accent: "#e10600",
          accentHover: "#b90500",
          silver: "#6b7280",
          gold: "#b8860b",
          bronze: "#a0522d",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ['"Gibed"', "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      // iOS-style corners
      borderRadius: {
        md: "12px",
        lg: "16px",
        xl: "22px",
        "2xl": "28px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.04)",
        md: "0 4px 16px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
