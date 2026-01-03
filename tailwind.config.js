// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx}",
    "./src/styles/**/*.css"
  ],

  theme: {
    extend: {
      colors: {
        danube: {
          blue: "#0071CE",
          blueLight: "#3393E0",
          blueDark: "#0057A1",
          dark: "#003B70",
          light: "#E5F1FA",
          accent: "#2DA44E",
          accentHover: "#24853E",
          accentLight: "#EAF7EE",
          grayLight: "#F5F7FA",
          gray: "#B0B7C3",
          grayDark: "#4A4A4A",
          white: "#FFFFFF",
          black: "#000000",
          warning: "#FFC107",
          error: "#D32F2F",
          success: "#2E7D32",
        },
      },

      fontFamily: {
        sans: ["'DejaVu Sans'", "Arial", "sans-serif"],
      },

      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },

      fontSize: {
        h1: ["3rem", { lineHeight: "1.1", fontWeight: "700" }],
        h2: ["2.25rem", { lineHeight: "1.2", fontWeight: "600" }],
        h3: ["1.75rem", { lineHeight: "1.3", fontWeight: "600" }],
        h4: ["1.5rem", { lineHeight: "1.35", fontWeight: "500" }],
        h5: ["1.25rem", { lineHeight: "1.4", fontWeight: "500" }],
        h6: ["1.125rem", { lineHeight: "1.4", fontWeight: "500" }],

        base: ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        sm: ["0.875rem", { lineHeight: "1.5" }],
        xs: ["0.75rem", { lineHeight: "1.4" }],

        display: ["4rem", { lineHeight: "1", fontWeight: "700" }],
      },

      letterSpacing: {
        tight: "-0.02em",
        wide: "0.05em",
      },

      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "3rem",
          "2xl": "4rem",
        },
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
          "2xl": "1536px",
        },
      },

      spacing: {
        0: "0px",
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "20px",
        6: "24px",
        8: "32px",
        10: "40px",
        12: "48px",
        16: "64px",
        20: "80px",
        24: "96px",
        32: "128px",
        40: "160px",
      },

      boxShadow: {
        sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
        md: "0 2px 8px rgba(0, 0, 0, 0.1)",
        lg: "0 4px 16px rgba(0, 0, 0, 0.15)",
        card: "0 6px 12px rgba(0, 0, 0, 0.08)",
      },

      borderRadius: {
        md: "0.5rem",
        xl: "1rem",
        "2xl": "1.5rem",
        full: "9999px",
      },

      /* 🔵 TIPOGRAFIE CUSTOM PENTRU CONTENT PRODUS */
      typography: {
        danube: {
          css: {
            "--tw-prose-body": "#4A4A4A",
            "--tw-prose-headings": "#003B70",
            "--tw-prose-bold": "#003B70",
            "--tw-prose-links": "#0071CE",

            "h2": {
              fontSize: "2.25rem",
              fontWeight: "600",
              lineHeight: "1.2",
              marginTop: "1.8rem",
              marginBottom: "1rem",
              color: "#003B70",
            },

            "h3": {
              fontSize: "1.75rem",
              fontWeight: "600",
              lineHeight: "1.3",
              marginTop: "1.4rem",
              marginBottom: "0.8rem",
              color: "#0057A1",
            },

            "p": {
              marginBottom: "1.2rem",
              fontSize: "1rem",
              lineHeight: "1.6",
            },

            "ul, ol": {
              marginTop: "1rem",
              marginBottom: "1rem",
              paddingLeft: "1.25rem",
            },

            "strong": {
              color: "#003B70",
              fontWeight: "600",
            }
          }
        }
      }

    },
  },

  plugins: [
    require("@tailwindcss/typography")
  ],
};
