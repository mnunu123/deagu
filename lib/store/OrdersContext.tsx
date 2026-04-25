"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Order, OrderLine, OrderMethod } from "@/lib/types";

// ============================================================================
// 사용자가 시연 중에 만든 주문을 보관하는 전역 상태.
// - /cart [주문하기]            → createOrder({ method: "app", ... })
// - /phone-order [접수 완료하기] → createOrder({ method: "phone", ... })
// - /order-complete             → lastOrder 를 그대로 렌더링
// - /admin/orders               → mock + liveOrders 를 함께 노출
// ============================================================================

const ORDERS_KEY = "deague:live-orders:v1";
const LAST_KEY = "deague:last-order:v1";

export interface CreateOrderInput {
  orderMethod: OrderMethod;
  customerName: string;
  customerPhone: string;
  address: string;
  marketName: string;
  storeCount: number;
  items: OrderLine[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

interface OrdersContextValue {
  liveOrders: Order[];      // 시연 중 만든 주문 (최신순)
  lastOrder: Order | null;  // 가장 최근 만든 주문 (order-complete용)
  createOrder: (input: CreateOrderInput) => Order;
  isHydrated: boolean;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

function generateOrderId(): string {
  // DGR-2026-XXXXX (5자리 시각 기반 고유키)
  const tail = (Date.now() % 100000).toString().padStart(5, "0");
  return `DGR-2026-${tail}`;
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [liveOrders, setLiveOrders] = useState<Order[]>([]);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  // localStorage → state
  useEffect(() => {
    try {
      const storedOrders = window.localStorage.getItem(ORDERS_KEY);
      if (storedOrders) {
        const parsed = JSON.parse(storedOrders) as Order[];
        if (Array.isArray(parsed)) setLiveOrders(parsed);
      }
      const storedLast = window.localStorage.getItem(LAST_KEY);
      if (storedLast) setLastOrder(JSON.parse(storedLast) as Order);
    } catch {
      /* ignore */
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(liveOrders));
    } catch {
      /* ignore */
    }
  }, [liveOrders, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      if (lastOrder) {
        window.localStorage.setItem(LAST_KEY, JSON.stringify(lastOrder));
      } else {
        window.localStorage.removeItem(LAST_KEY);
      }
    } catch {
      /* ignore */
    }
  }, [lastOrder, isHydrated]);

  const createOrder = useCallback((input: CreateOrderInput): Order => {
    const order: Order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      ...input,
      status: "접수",
      deliveryStatus: "대기",
      isBundled: true,
    };
    setLiveOrders((prev) => [order, ...prev]);
    setLastOrder(order);
    return order;
  }, []);

  const value = useMemo<OrdersContextValue>(
    () => ({ liveOrders, lastOrder, createOrder, isHydrated }),
    [liveOrders, lastOrder, createOrder, isHydrated],
  );

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}

export function useOrders(): OrdersContextValue {
  const ctx = useContext(OrdersContext);
  if (!ctx) {
    throw new Error("useOrders는 <OrdersProvider> 내부에서만 사용할 수 있습니다.");
  }
  return ctx;
}
