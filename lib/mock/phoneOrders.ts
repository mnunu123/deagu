import type { PhoneOrder } from "@/lib/types";

// 전화주문 접수 4건 — 어르신/보호자 등 다양한 케이스
export const PHONE_ORDERS: PhoneOrder[] = [
  {
    id: "PH-2026-0211",
    createdAt: "2026-04-25T09:35:00+09:00",
    customerName: "윤복순",
    customerPhone: "010-1111-2233",
    marketId: "dalseo",
    marketName: "달서시장",
    requestNote:
      "사과 1박스랑 시금치 한 단, 멸치볶음 한 팩 부탁드려요. 깨끗한 걸로요.",
    preferredCallTime: "오전",
    address: "대구광역시 달서구 송현로 45, 5동 304호",
    status: "미처리",
  },
  {
    id: "PH-2026-0210",
    createdAt: "2026-04-25T09:08:00+09:00",
    customerName: "이성호 (보호자: 어머니 주문 대신 접수)",
    customerPhone: "010-2222-4455",
    marketId: "sinmae",
    marketName: "신매시장",
    requestNote:
      "어머니 댁으로 보낼 거예요. 감자 2kg, 양파 1망, 닭가슴살 1kg, 자른 미역 200g 부탁합니다.",
    preferredCallTime: "오후",
    address: "대구광역시 수성구 신매로 12, 707호",
    status: "통화완료",
    assignedAgent: "상담사 박OO",
  },
  {
    id: "PH-2026-0209",
    createdAt: "2026-04-25T08:42:00+09:00",
    customerName: "한금자",
    customerPhone: "010-3333-7788",
    marketId: "waryong",
    marketName: "와룡시장",
    requestNote:
      "어버이날 선물용으로 활 전복 5미하고 백설기 1되 부탁할게요. 박스 포장 가능하면 부탁드려요.",
    preferredCallTime: "저녁",
    address: "대구광역시 달서구 와룡로 88, 1502호",
    status: "주문전환",
    assignedAgent: "상담사 김OO",
  },
  {
    id: "PH-2026-0208",
    createdAt: "2026-04-24T17:55:00+09:00",
    customerName: "박영숙",
    customerPhone: "010-4444-9911",
    marketId: null,
    marketName: "상담원 추천",
    requestNote:
      "5만원 선에서 일주일치 반찬거리 알아서 좀 보내주세요. 매운 음식은 빼고요.",
    preferredCallTime: "오전",
    address: "대구광역시 달서구 본리동 23, 401호",
    status: "통화완료",
    assignedAgent: "상담사 이OO",
  },
];
