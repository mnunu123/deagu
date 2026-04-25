// ============================================================================
// 목데이터 통합 진입점 + 조회 헬퍼
// 페이지에서는 이 파일만 import 해서 사용:
//   import { getMarketById, getStoresByMarket, ... } from "@/lib/mock";
// ============================================================================

import type {
  CartGroup,
  CartItem,
  Market,
  MarketId,
  Order,
  PhoneOrder,
  Product,
  ProductId,
  Store,
  StoreId,
} from "@/lib/types";

import { MARKETS } from "./markets";
import { STORES } from "./stores";
import { PRODUCTS } from "./products";
import { ORDERS } from "./orders";
import { PHONE_ORDERS } from "./phoneOrders";

// 묶음배송비 상수 (점포 수와 무관하게 1회만 부과)
export const BUNDLE_SHIPPING_FEE = 3000;

// ─── re-export ───────────────────────────────────────────────────────────────
export { MARKETS, STORES, PRODUCTS, ORDERS, PHONE_ORDERS };

// ─── 시장 ────────────────────────────────────────────────────────────────────
export function getAllMarkets(): Market[] {
  return MARKETS;
}

export function getMarketById(id: MarketId): Market | undefined {
  return MARKETS.find((m) => m.id === id);
}

// ─── 점포 ────────────────────────────────────────────────────────────────────
export function getStoresByMarket(marketId: MarketId): Store[] {
  return STORES.filter((s) => s.marketId === marketId);
}

export function getStoreById(id: StoreId): Store | undefined {
  return STORES.find((s) => s.id === id);
}

// ─── 상품 ────────────────────────────────────────────────────────────────────
export function getProductsByStore(storeId: StoreId): Product[] {
  return PRODUCTS.filter((p) => p.storeId === storeId);
}

export function getProductById(id: ProductId): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

// ─── 장바구니 ────────────────────────────────────────────────────────────────
// 시연용: 화면에 바로 보여줄 수 있는 샘플 장바구니 (3개 점포)
export const SAMPLE_CART: CartItem[] = [
  { productId: "p-001", quantity: 1 }, // 사과 부사 (달서청과)
  { productId: "p-004", quantity: 2 }, // 설향 딸기 (달서청과)
  { productId: "p-012", quantity: 1 }, // 한돈 삼겹살 (형제정육점)
  { productId: "p-033", quantity: 1 }, // 포기 김치 (어머니반찬)
];

/**
 * 장바구니(상품ID + 수량 배열)를 점포 단위로 그룹핑.
 * 화면 렌더링이 필요로 하는 storeName/marketName/소계까지 계산해서 반환.
 */
export function buildCartGroups(cart: CartItem[]): CartGroup[] {
  const byStore = new Map<StoreId, CartGroup>();

  for (const ci of cart) {
    const product = getProductById(ci.productId);
    if (!product) continue;

    const store = getStoreById(product.storeId);
    if (!store) continue;

    const market = getMarketById(store.marketId);
    const marketName = market?.name ?? "";

    let group = byStore.get(store.id);
    if (!group) {
      group = {
        storeId: store.id,
        storeName: store.name,
        marketName,
        items: [],
        groupSubtotal: 0,
      };
      byStore.set(store.id, group);
    }

    const lineTotal = product.price * ci.quantity;
    group.items.push({ product, quantity: ci.quantity, lineTotal });
    group.groupSubtotal += lineTotal;
  }

  return Array.from(byStore.values());
}

export function calcCartTotals(groups: CartGroup[]) {
  const subtotal = groups.reduce((s, g) => s + g.groupSubtotal, 0);
  const shipping = groups.length > 0 ? BUNDLE_SHIPPING_FEE : 0;
  const itemCount = groups.reduce(
    (s, g) => s + g.items.reduce((n, it) => n + it.quantity, 0),
    0,
  );
  return {
    storeCount: groups.length,
    itemCount,
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}

// ─── 주문 / 전화주문 ─────────────────────────────────────────────────────────
export function getAllOrders(): Order[] {
  return ORDERS;
}

export function getOrderById(id: string): Order | undefined {
  return ORDERS.find((o) => o.id === id);
}

export function getAllPhoneOrders(): PhoneOrder[] {
  return PHONE_ORDERS;
}

// ─── 운영자 KPI ──────────────────────────────────────────────────────────────
export function getOrderKpis() {
  const orders = ORDERS; // 시연용 — 전체를 "오늘"로 간주

  // 진행 중: 취소가 아니면서 배송이 아직 안 끝난 주문
  const inProgress = orders.filter(
    (o) => o.status !== "취소" && o.deliveryStatus !== "배송완료",
  );

  // 전화주문 대행으로 들어온 주문 수
  const phoneOrders = orders.filter((o) => o.orderMethod === "phone").length;

  // 매출: 취소 제외
  const revenue = orders
    .filter((o) => o.status !== "취소")
    .reduce((s, o) => s + o.total, 0);

  return {
    todayOrders: orders.length,
    inProgressOrders: inProgress.length,
    phoneOrders,
    todayRevenue: revenue,
  };
}
