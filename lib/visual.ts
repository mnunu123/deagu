import type { MarketId, ProductCategory } from "./types";

// ============================================================================
// 시각 정체성 헬퍼
// 회색 placeholder 대신, 카테고리·시장별 이모지 + 따뜻한 그라데이션을 사용해
// "전통시장 + 신선식품" 분위기를 한눈에 느끼게 한다.
//
// ※ Tailwind는 빌드 타임에 클래스를 스캔하므로 클래스 문자열은 반드시 리터럴로
//    표기해야 한다. (tailwind.config.ts content 에 "./lib/**/*.{ts,tsx}" 포함됨)
// ============================================================================

const CATEGORY_EMOJI: Record<ProductCategory, string> = {
  청과: "🍎",
  채소: "🥬",
  정육: "🥩",
  수산: "🐟",
  반찬: "🍱",
  "떡·간식": "🍡",
  건어물: "🍤",
};

const CATEGORY_GRADIENT: Record<ProductCategory, string> = {
  청과: "from-rose-100 to-orange-100",
  채소: "from-lime-100 to-emerald-100",
  정육: "from-rose-100 to-pink-100",
  수산: "from-sky-100 to-blue-100",
  반찬: "from-amber-100 to-yellow-100",
  "떡·간식": "from-pink-100 to-fuchsia-100",
  건어물: "from-amber-100 to-orange-100",
};

export function categoryEmoji(c: ProductCategory): string {
  return CATEGORY_EMOJI[c];
}

export function categoryGradient(c: ProductCategory): string {
  return CATEGORY_GRADIENT[c];
}

// ─── 시장별 비주얼 ──────────────────────────────────────────────────────────
const MARKET_EMOJI: Record<string, string> = {
  dalseo: "🍎", // 달서시장 — 청과·반찬
  sinmae: "🥬", // 신매시장 — 채소·떡
  waryong: "🐟", // 와룡시장 — 청과·수산
};

const MARKET_GRADIENT: Record<string, string> = {
  dalseo: "from-rose-200 via-orange-100 to-amber-100",
  sinmae: "from-emerald-200 via-lime-100 to-yellow-100",
  waryong: "from-sky-200 via-blue-100 to-indigo-100",
};

const MARKET_TONE: Record<string, string> = {
  dalseo: "text-rose-700",
  sinmae: "text-emerald-700",
  waryong: "text-sky-700",
};

export function marketEmoji(id: MarketId): string {
  return MARKET_EMOJI[id] ?? "🏪";
}

export function marketGradient(id: MarketId): string {
  return MARKET_GRADIENT[id] ?? "from-ink-100 to-ink-300";
}

export function marketTone(id: MarketId): string {
  return MARKET_TONE[id] ?? "text-ink-700";
}
