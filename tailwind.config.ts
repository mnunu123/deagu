import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#E63946",
          dark: "#B5202C",
          light: "#FCE5E7",
        },
        // 보조 컬러: 시장 깃발 / 단호박을 연상시키는 따뜻한 호박색
        accent: {
          DEFAULT: "#F59E0B",
          dark: "#B45309",
          light: "#FEF3C7",
        },
        ink: {
          900: "#1B1B1F",
          700: "#3A3A40",
          500: "#6B6B73",
          300: "#C9C9CF",
          100: "#F2F2F4",
        },
        canvas: "#FBF8F5", // 따뜻한 크림 배경
      },
      fontFamily: {
        sans: ["Pretendard", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(27,27,31,0.04), 0 4px 16px rgba(27,27,31,0.04)",
        "card-hover": "0 4px 12px rgba(27,27,31,0.06), 0 12px 32px rgba(27,27,31,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
