import type { Product } from "@/lib/types";

export const PRODUCTS: Product[] = [
  // ───── 달서시장 / 달서청과 (청과) ─────
  { id: "p-001", storeId: "s-dalseo-cheonggwa", name: "사과 부사",   unit: "5kg / 1박스", price: 18000, category: "청과", inStock: true },
  { id: "p-002", storeId: "s-dalseo-cheonggwa", name: "신고배",       unit: "5개입",       price: 12000, category: "청과", inStock: true },
  { id: "p-003", storeId: "s-dalseo-cheonggwa", name: "제주 감귤",    unit: "3kg",         price: 9000,  category: "청과", inStock: true },
  { id: "p-004", storeId: "s-dalseo-cheonggwa", name: "설향 딸기",    unit: "500g",        price: 8500,  category: "청과", inStock: true },

  // ───── 달서시장 / 형제정육점 (정육) ─────
  { id: "p-011", storeId: "s-dalseo-jeongyuk",  name: "한우 등심",    unit: "300g",        price: 38000, category: "정육", inStock: true },
  { id: "p-012", storeId: "s-dalseo-jeongyuk",  name: "한돈 삼겹살",  unit: "500g",        price: 14000, category: "정육", inStock: true },
  { id: "p-013", storeId: "s-dalseo-jeongyuk",  name: "닭다리살",     unit: "1kg",         price: 8500,  category: "정육", inStock: true },
  { id: "p-014", storeId: "s-dalseo-jeongyuk",  name: "한우 양지",    unit: "400g",        price: 22000, category: "정육", inStock: false },

  // ───── 달서시장 / 동해수산 (수산) ─────
  { id: "p-021", storeId: "s-dalseo-susan",     name: "고등어 (손질)", unit: "2마리",       price: 7000,  category: "수산", inStock: true },
  { id: "p-022", storeId: "s-dalseo-susan",     name: "갈치",         unit: "1마리 (中)",   price: 12000, category: "수산", inStock: true },
  { id: "p-023", storeId: "s-dalseo-susan",     name: "오징어",       unit: "3마리",       price: 9000,  category: "수산", inStock: true },
  { id: "p-024", storeId: "s-dalseo-susan",     name: "흰다리새우",   unit: "500g",        price: 18000, category: "수산", inStock: true },

  // ───── 달서시장 / 어머니반찬 (반찬) ─────
  { id: "p-031", storeId: "s-dalseo-banchan",   name: "시금치 무침",  unit: "1팩 (200g)",  price: 4000,  category: "반찬", inStock: true },
  { id: "p-032", storeId: "s-dalseo-banchan",   name: "멸치 볶음",    unit: "1팩 (150g)",  price: 5000,  category: "반찬", inStock: true },
  { id: "p-033", storeId: "s-dalseo-banchan",   name: "포기 김치",    unit: "1kg",         price: 12000, category: "반찬", inStock: true },
  { id: "p-034", storeId: "s-dalseo-banchan",   name: "장조림",       unit: "1팩 (200g)",  price: 7000,  category: "반찬", inStock: true },

  // ───── 신매시장 / 신매농산 (채소) ─────
  { id: "p-041", storeId: "s-sinmae-chaeso",    name: "대파",         unit: "1단",         price: 3500,  category: "채소", inStock: true },
  { id: "p-042", storeId: "s-sinmae-chaeso",    name: "양파",         unit: "1.5kg망",     price: 4500,  category: "채소", inStock: true },
  { id: "p-043", storeId: "s-sinmae-chaeso",    name: "시금치",       unit: "1단 (300g)",  price: 3000,  category: "채소", inStock: true },
  { id: "p-044", storeId: "s-sinmae-chaeso",    name: "감자",         unit: "2kg",         price: 6000,  category: "채소", inStock: true },
  { id: "p-045", storeId: "s-sinmae-chaeso",    name: "단호박",       unit: "1통",         price: 4000,  category: "채소", inStock: true },

  // ───── 신매시장 / 부산떡집 (떡·간식) ─────
  { id: "p-051", storeId: "s-sinmae-tteok",     name: "콩고물 인절미", unit: "10개입",      price: 7000,  category: "떡·간식", inStock: true },
  { id: "p-052", storeId: "s-sinmae-tteok",     name: "팥 시루떡",    unit: "1되",         price: 9000,  category: "떡·간식", inStock: true },
  { id: "p-053", storeId: "s-sinmae-tteok",     name: "절편",         unit: "20개입",      price: 6000,  category: "떡·간식", inStock: true },

  // ───── 신매시장 / 푸른수산 (수산·건어물) ─────
  { id: "p-061", storeId: "s-sinmae-susan",     name: "참조기",       unit: "5마리",       price: 15000, category: "수산", inStock: true },
  { id: "p-062", storeId: "s-sinmae-susan",     name: "국물용 멸치",  unit: "300g",        price: 12000, category: "건어물", inStock: true },
  { id: "p-063", storeId: "s-sinmae-susan",     name: "자른 미역",    unit: "200g",        price: 5000,  category: "건어물", inStock: true },
  { id: "p-064", storeId: "s-sinmae-susan",     name: "다시마",       unit: "150g",        price: 4500,  category: "건어물", inStock: true },

  // ───── 신매시장 / 행복정육 (정육) ─────
  { id: "p-071", storeId: "s-sinmae-jeongyuk",  name: "돼지 앞다리살", unit: "1kg",         price: 13000, category: "정육", inStock: true },
  { id: "p-072", storeId: "s-sinmae-jeongyuk",  name: "닭가슴살",     unit: "1kg",         price: 9000,  category: "정육", inStock: true },
  { id: "p-073", storeId: "s-sinmae-jeongyuk",  name: "양념 불고기",  unit: "500g",        price: 11000, category: "정육", inStock: true },

  // ───── 와룡시장 / 와룡청과 (청과) ─────
  { id: "p-081", storeId: "s-waryong-cheonggwa", name: "성주 참외",   unit: "2.5kg",       price: 16000, category: "청과", inStock: true },
  { id: "p-082", storeId: "s-waryong-cheonggwa", name: "수박 (中)",   unit: "1통 6kg내외", price: 18000, category: "청과", inStock: true },
  { id: "p-083", storeId: "s-waryong-cheonggwa", name: "샤인머스캣",  unit: "1송이 700g",  price: 14000, category: "청과", inStock: true },
  { id: "p-084", storeId: "s-waryong-cheonggwa", name: "복숭아",      unit: "5개입",       price: 11000, category: "청과", inStock: true },

  // ───── 와룡시장 / 산골떡방앗간 (떡·간식) ─────
  { id: "p-091", storeId: "s-waryong-tteok",    name: "백설기",       unit: "1되",         price: 8000,  category: "떡·간식", inStock: true },
  { id: "p-092", storeId: "s-waryong-tteok",    name: "가래떡",       unit: "1kg",         price: 7000,  category: "떡·간식", inStock: true },
  { id: "p-093", storeId: "s-waryong-tteok",    name: "송편",         unit: "20개입",      price: 9000,  category: "떡·간식", inStock: false },

  // ───── 와룡시장 / 일등반찬 (반찬) ─────
  { id: "p-101", storeId: "s-waryong-banchan",  name: "깍두기",       unit: "1kg",         price: 10000, category: "반찬", inStock: true },
  { id: "p-102", storeId: "s-waryong-banchan",  name: "콩나물 무침",  unit: "1팩 (200g)",  price: 3500,  category: "반찬", inStock: true },
  { id: "p-103", storeId: "s-waryong-banchan",  name: "어묵 볶음",    unit: "1팩 (250g)",  price: 5500,  category: "반찬", inStock: true },

  // ───── 와룡시장 / 싱싱수산 (수산) ─────
  { id: "p-111", storeId: "s-waryong-susan",    name: "활 광어",      unit: "1kg (회용)",  price: 32000, category: "수산", inStock: true },
  { id: "p-112", storeId: "s-waryong-susan",    name: "활 우럭",      unit: "1마리 800g",  price: 18000, category: "수산", inStock: true },
  { id: "p-113", storeId: "s-waryong-susan",    name: "키조개",       unit: "1kg",         price: 15000, category: "수산", inStock: true },
  { id: "p-114", storeId: "s-waryong-susan",    name: "활 전복",      unit: "5미",         price: 25000, category: "수산", inStock: true },
];
