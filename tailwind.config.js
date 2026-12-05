/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F3EEE4",
        ink: "#16140F",
        body: "#3B372D",
        muted: "#5C574B",
        accent: "#C8431F",
        sand: "#E7D9BF",
        sage: "#CFDCCB",
        cream: "#FFFDF8",
        tan: "#EBE3D3",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
