import type { Market } from "@/lib/types";

export const MARKETS: Market[] = [
  {
    id: "dalseo",
    name: "달서시장",
    region: "달서구",
    address: "대구광역시 달서구 송현로 ○○",
    hours: "08:00 ~ 20:00 (둘째·넷째 일요일 휴무)",
    storeCount: 180,
    tags: ["청과", "정육", "수산", "반찬"],
    description:
      "달서구 주민이 즐겨 찾는 생활밀착형 시장. 신선식품과 반찬류가 강점입니다.",
  },
  {
    id: "sinmae",
    name: "신매시장",
    region: "수성구",
    address: "대구광역시 수성구 달구벌대로 ○○",
    hours: "07:00 ~ 21:00",
    storeCount: 120,
    tags: ["채소", "떡·간식", "정육", "수산"],
    description:
      "수성구 신매광장 인근에 자리한 동네 시장. 채소·떡류와 분식 먹거리가 풍부합니다.",
  },
  {
    id: "waryong",
    name: "와룡시장",
    region: "달서구",
    address: "대구광역시 달서구 와룡로 ○○",
    hours: "08:00 ~ 20:00",
    storeCount: 95,
    tags: ["청과", "수산", "반찬", "떡·간식"],
    description:
      "달서구 이현동 일대를 대표하는 골목 시장. 제철 과일과 활어가 특히 유명합니다.",
  },
];
