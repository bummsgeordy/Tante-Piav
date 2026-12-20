/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        clinical: {
          ink: "#14243c",
          text: "#273e54",
          muted: "#5d6b7a",
          line: "#d7e1ea",
          surface: "#f7fafc",
          accent: "#087371",
          accentDark: "#095b59",
          warning: "#b45309",
          danger: "#b91c1c"
        }
      },
      boxShadow: {
        soft: "0 10px 28px rgba(20, 33, 61, 0.08)"
      }
    }
  },
  plugins: []
};
