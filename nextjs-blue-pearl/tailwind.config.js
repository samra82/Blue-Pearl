// tailwind.config.js
module.exports = {
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        "spin-slow": "spin 40s linear infinite",
        "fade-in-up": "fadeInUp 0.8s ease-out both",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        // maybe others
      },
    },
  },
  plugins: [
  require('tailwind-scrollbar-hide')
]
};
