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
import type { CartItem, ProductId } from "@/lib/types";

// ============================================================================
// 공동장바구니 Context
// - 여러 점포의 상품을 같은 장바구니에 담음 (점포 구분은 화면에서 join 시 처리)
// - 새로고침에도 유지되도록 localStorage 동기화 (시연 편의)
// ============================================================================

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  addItem: (productId: ProductId, quantity?: number) => void;
  removeItem: (productId: ProductId) => void;
  updateQuantity: (productId: ProductId, quantity: number) => void;
  clearCart: () => void;
  isHydrated: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "deague:cart:v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // 1) localStorage → state (마운트 시 1회)
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      /* 손상된 데이터는 무시 */
    }
    setIsHydrated(true);
  }, []);

  // 2) state → localStorage (변경 시 동기화)
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* 용량 초과 등 무시 */
    }
  }, [items, isHydrated]);

  const addItem = useCallback((productId: ProductId, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.productId === productId);
      if (existing) {
        return prev.map((it) =>
          it.productId === productId
            ? { ...it, quantity: it.quantity + quantity }
            : it,
        );
      }
      return [...prev, { productId, quantity }];
    });
  }, []);

  const removeItem = useCallback((productId: ProductId) => {
    setItems((prev) => prev.filter((it) => it.productId !== productId));
  }, []);

  const updateQuantity = useCallback(
    (productId: ProductId, quantity: number) => {
      if (quantity <= 0) {
        setItems((prev) => prev.filter((it) => it.productId !== productId));
        return;
      }
      setItems((prev) =>
        prev.map((it) =>
          it.productId === productId ? { ...it, quantity } : it,
        ),
      );
    },
    [],
  );

  const clearCart = useCallback(() => setItems([]), []);

  const totalQuantity = useMemo(
    () => items.reduce((s, it) => s + it.quantity, 0),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalQuantity,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isHydrated,
    }),
    [
      items,
      totalQuantity,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isHydrated,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart는 <CartProvider> 내부에서만 사용할 수 있습니다.");
  }
  return ctx;
}
