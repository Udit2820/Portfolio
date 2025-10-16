/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: "#ff4ecd",
          cyan: "#00f5ff",
          purple: "#7a5cff"
        }
      },
      boxShadow: {
        // Softer, lighter glow
        glow: "0 0 10px rgba(122,92,255,0.22), 0 0 24px rgba(122,92,255,0.12)",
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}

