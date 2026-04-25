// ============================================================================
// 대구로 플랫폼 도메인 타입
// ============================================================================

// ID 별칭 — 의미를 코드에서 바로 보이게 하기 위함
export type MarketId = string;
export type StoreId = string;
export type ProductId = string;
export type OrderId = string;
export type PhoneOrderId = string;

// 상품/점포 카테고리
export type ProductCategory =
  | "청과"
  | "채소"
  | "정육"
  | "수산"
  | "반찬"
  | "떡·간식"
  | "건어물";

// ----------------------------------------------------------------------------
// 시장 (Market)
// ----------------------------------------------------------------------------
export interface Market {
  id: MarketId;
  name: string;            // 예: "달서시장"
  region: string;          // 예: "달서구"
  address: string;
  hours: string;           // 운영시간 표시용
  storeCount: number;      // 표시용 (실제 가맹 점포 수)
  tags: string[];          // 카드에 표시될 태그
  description: string;
}

// ----------------------------------------------------------------------------
// 점포 (Store)
// ----------------------------------------------------------------------------
export interface Store {
  id: StoreId;
  marketId: MarketId;
  name: string;            // 예: "달서청과"
  category: ProductCategory;
  phone: string;
  description: string;
}

// ----------------------------------------------------------------------------
// 상품 (Product)
// ----------------------------------------------------------------------------
export interface Product {
  id: ProductId;
  storeId: StoreId;
  name: string;            // 예: "사과 부사"
  unit: string;            // 예: "5kg / 1박스"
  price: number;           // 원
  category: ProductCategory;
  inStock: boolean;
}

// ----------------------------------------------------------------------------
// 장바구니 (Cart)
// ----------------------------------------------------------------------------
// 장바구니 자체는 상품ID + 수량의 단순 구조로만 둠.
// 화면에서 점포/시장 단위 그룹핑은 join 시점에 계산.
export interface CartItem {
  productId: ProductId;
  quantity: number;
}

// 화면용으로 점포별 묶어 보여줄 때 쓰는 구조
export interface CartGroup {
  storeId: StoreId;
  storeName: string;
  marketName: string;
  items: Array<{
    product: Product;
    quantity: number;
    lineTotal: number;
  }>;
  groupSubtotal: number;
}

// ----------------------------------------------------------------------------
// 주문 (Order) — 운영자 대시보드용
// ----------------------------------------------------------------------------

// 주문 방식: 사용자가 앱에서 직접 / 상인·지원 인력의 전화 대행
export type OrderMethod = "app" | "phone";

// 주문 상태: 비즈니스 워크플로우 (접수됐는지/확인했는지/완료/취소)
export type OrderStatus = "접수" | "확인" | "완료" | "취소";

// 배송 상태: 물류 진행 상태 (실제 묶음배송이 어디까지 진행됐는지)
export type DeliveryStatus = "대기" | "픽업중" | "배송중" | "배송완료";

export interface OrderLine {
  productId: ProductId;
  productName: string;
  storeName: string;
  marketName: string;
  unit: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: OrderId;
  createdAt: string;              // ISO timestamp
  customerName: string;
  customerPhone: string;
  address: string;
  items: OrderLine[];
  storeCount: number;             // 묶음 점포 수
  marketName: string;             // 대표 시장 (표시용)
  subtotal: number;
  shippingFee: number;
  total: number;
  orderMethod: OrderMethod;       // 앱 / 전화주문 대행
  status: OrderStatus;            // 주문 상태 (비즈니스)
  deliveryStatus: DeliveryStatus; // 배송 상태 (물류)
  isBundled: boolean;
}

// ----------------------------------------------------------------------------
// 전화주문 접수 (PhoneOrder)
// ----------------------------------------------------------------------------
export type PhoneOrderStatus = "미처리" | "통화완료" | "주문전환" | "취소";

export type PreferredCallTime = "오전" | "오후" | "저녁";

export interface PhoneOrder {
  id: PhoneOrderId;
  createdAt: string;                    // ISO timestamp
  customerName: string;
  customerPhone: string;
  marketId: MarketId | null;            // null = 상담원이 추천
  marketName: string;                   // 표시용 (없으면 "상담원 추천")
  requestNote: string;                  // 자유 요청 내용
  preferredCallTime: PreferredCallTime;
  address: string;
  status: PhoneOrderStatus;
  assignedAgent?: string;               // 담당 상담원
}
