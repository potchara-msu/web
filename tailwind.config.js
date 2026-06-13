/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./app/app.vue",
    "./app/error.vue"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        secondary: "#8B5CF6",
        "on-surface": "#1E293B",
        "on-surface-variant": "#64748B",
        surface: "#F8FAFC",
        background: "#F1F5F9",
        "outline-variant": "#E2E8F0"
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "1rem",
        xl: "1rem",
        full: "9999px"
      },
      spacing: {
        "container-padding": "20px",
        "stack-gap-md": "16px",
        "stack-gap-lg": "24px",
        "grid-gutter": "16px",
        "stack-gap-sm": "8px",
        "section-margin": "32px"
      },
      fontFamily: {
        "body-md": ["Plus Jakarta Sans"],
        "headline-lg": ["Plus Jakarta Sans"],
        "headline-md": ["Plus Jakarta Sans"],
        "label-md": ["Plus Jakarta Sans"]
      },
      fontSize: {
        "headline-lg-mobile": ["24px", { lineHeight: "32px", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "headline-lg": ["30px", { lineHeight: "38px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "16px", letterSpacing: "0.01em", fontWeight: "600" }],
        "price-display": ["22px", { lineHeight: "22px", fontWeight: "700" }],
        "headline-md": ["20px", { lineHeight: "28px", fontWeight: "600" }]
      }
    }
  },
  plugins: []
}
