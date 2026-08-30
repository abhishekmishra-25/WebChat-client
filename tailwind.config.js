/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        app: "#F4F5FA",
        surface: "#FFFFFF",
        border: {
          DEFAULT: "#ECEDF4",
          strong: "#DEE0EC",
        },
        ink: {
          DEFAULT: "#191B26",
          muted: "#8A8FA3",
          soft: "#B4B8C7",
        },
        brand: {
          50: "#F0F0FE",
          100: "#E1E2FD",
          200: "#C3C5FB",
          400: "#8083F4",
          500: "#5B5FEF",
          600: "#4548C9",
          700: "#33359C",
        },
        accent: {
          mint: "#2ED47A",
          coral: "#FF6B6B",
          amber: "#FFB020",
        },
        bubble: {
          sent: "#5B5FEF",
          received: "#F1F2F8",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(25, 27, 38, 0.04)",
        panel: "0 4px 24px rgba(25, 27, 38, 0.06)",
        bubble: "0 2px 8px rgba(91, 95, 239, 0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        typingDot: {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "30%": { transform: "translateY(-4px)", opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        typingDot: "typingDot 1.2s infinite ease-in-out",
        fadeInUp: "fadeInUp 0.25s ease-out",
      },
    },
  },
  plugins: [],
};
