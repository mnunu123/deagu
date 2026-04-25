import type { Store } from "@/lib/types";

export const STORES: Store[] = [
  // ───── 달서시장 ─────
  {
    id: "s-dalseo-cheonggwa",
    marketId: "dalseo",
    name: "달서청과",
    category: "청과",
    phone: "053-111-1101",
    description: "30년 전통 과일 전문점. 사장님이 매일 새벽 직접 경매로 들여옵니다.",
  },
  {
    id: "s-dalseo-jeongyuk",
    marketId: "dalseo",
    name: "형제정육점",
    category: "정육",
    phone: "053-111-1102",
    description: "한우·한돈만 취급. 부위별 맞춤 손질을 무료로 제공합니다.",
  },
  {
    id: "s-dalseo-susan",
    marketId: "dalseo",
    name: "동해수산",
    category: "수산",
    phone: "053-111-1103",
    description: "포항·울산에서 직송된 자연산 활어와 손질된 생선이 주력.",
  },
  {
    id: "s-dalseo-banchan",
    marketId: "dalseo",
    name: "어머니반찬",
    category: "반찬",
    phone: "053-111-1104",
    description: "매일 아침 만드는 반찬 30여 종. 1인 가구 소량 포장 지원.",
  },

  // ───── 신매시장 ─────
  {
    id: "s-sinmae-chaeso",
    marketId: "sinmae",
    name: "신매농산",
    category: "채소",
    phone: "053-222-2201",
    description: "경산·청도에서 들어오는 제철 채소가 주력 품목입니다.",
  },
  {
    id: "s-sinmae-tteok",
    marketId: "sinmae",
    name: "부산떡집",
    category: "떡·간식",
    phone: "053-222-2202",
    description: "수제 떡과 한과를 매일 빚어내는 70년 노포.",
  },
  {
    id: "s-sinmae-susan",
    marketId: "sinmae",
    name: "푸른수산",
    category: "수산",
    phone: "053-222-2203",
    description: "건어물과 손질 생선 위주. 미역·다시마 인기 상품.",
  },
  {
    id: "s-sinmae-jeongyuk",
    marketId: "sinmae",
    name: "행복정육",
    category: "정육",
    phone: "053-222-2204",
    description: "한돈·국내산 닭고기 전문. 양념육도 함께 판매합니다.",
  },

  // ───── 와룡시장 ─────
  {
    id: "s-waryong-cheonggwa",
    marketId: "waryong",
    name: "와룡청과",
    category: "청과",
    phone: "053-333-3301",
    description: "제철 과일을 저렴하게. 박스 단위 도매가로도 구매 가능.",
  },
  {
    id: "s-waryong-tteok",
    marketId: "waryong",
    name: "산골떡방앗간",
    category: "떡·간식",
    phone: "053-333-3302",
    description: "백설기·인절미 등 잔치용 떡 주문도 가능합니다.",
  },
  {
    id: "s-waryong-banchan",
    marketId: "waryong",
    name: "일등반찬",
    category: "반찬",
    phone: "053-333-3303",
    description: "김치류와 무침류가 강점. 사장님 손맛으로 유명.",
  },
  {
    id: "s-waryong-susan",
    marketId: "waryong",
    name: "싱싱수산",
    category: "수산",
    phone: "053-333-3304",
    description: "활어 회와 조개류 전문. 즉석 손질 서비스 포함.",
  },
];
