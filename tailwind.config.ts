import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        xl: "1200px",
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        primary: "var(--color-primary)",
        ink: "var(--color-ink)",
        action: "var(--color-action)",
        bg: "var(--color-bg)",
        paper: "var(--color-paper)",
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        blueLight: "var(--color-blue-light)",
        redLight: "var(--color-red-light)",
        greenLight: "var(--color-green-light)",
        line: "var(--color-gray-100)",
        border: "var(--color-gray-200)",
        muted: "var(--color-gray-400)",
        body: "var(--color-gray-600)",
        city: {
          hcm: "var(--color-city-hcm)",
          hanoi: "var(--color-city-hanoi)",
          danang: "var(--color-city-danang)",
          nhatrang: "var(--color-city-nhatrang)",
          phuquoc: "var(--color-city-phuquoc)",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "sans-serif",
        ],
        data: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.06)",
        canvas: "0 4px 24px rgba(0,0,0,0.06)",
        modal: "0 8px 32px rgba(0,0,0,0.12)",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
      },
    },
  },
  plugins: [],
};

export default config;

