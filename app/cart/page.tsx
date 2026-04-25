"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import {
  BUNDLE_SHIPPING_FEE,
  buildCartGroups,
  calcCartTotals,
} from "@/lib/mock";
import { useCart } from "@/lib/store/CartContext";
import { useOrders } from "@/lib/store/OrdersContext";
import { categoryEmoji, categoryGradient } from "@/lib/visual";
import type { OrderLine } from "@/lib/types";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, clearCart, isHydrated } = useCart();
  const { createOrder } = useOrders();

  const groups = useMemo(() => buildCartGroups(items), [items]);
  const totals = useMemo(() => calcCartTotals(groups), [groups]);

  function handleCheckout() {
    if (groups.length === 0) return;

    const orderLines: OrderLine[] = groups.flatMap((g) =>
      g.items.map(({ product, quantity }) => ({
        productId: product.id,
        productName: product.name,
        storeName: g.storeName,
        marketName: g.marketName,
        unit: product.unit,
        unitPrice: product.price,
        quantity,
      })),
    );

    // 가장 많이 담긴 시장을 대표 시장으로 표시
    const marketName = groups[0]?.marketName ?? "대구 전통시장";

    createOrder({
      orderMethod: "app",
      customerName: "게스트 주문",
      customerPhone: "010-0000-0000",
      address: "대구광역시 ○○구 ○○로 (시연)",
      marketName,
      storeCount: totals.storeCount,
      items: orderLines,
      subtotal: totals.subtotal,
      shippingFee: totals.shipping,
      total: totals.total,
    });

    clearCart();
    router.push("/order-complete");
  }

  // 빈 장바구니
  if (groups.length === 0) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-brand-light text-3xl">
            🛒
          </div>
          <h1 className="mt-4 text-2xl font-extrabold">
            공동장바구니가 비어 있어요
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            여러 점포의 상품을 한 장바구니에 담고, 한 번에 묶음배송으로
            받아보세요.
          </p>
          <Link href="/markets" className="btn-primary mt-6">
            시장 둘러보기 →
          </Link>
          {!isHydrated && (
            <p className="mt-3 text-[11px] text-ink-300">
              장바구니 불러오는 중…
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="flex items-end justify-between">
        <div>
          <span className="badge bg-brand-light text-brand-dark">
            공동장바구니
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">
            한 번에 결제, 한 번에 배송
          </h1>
          <p className="mt-1 text-ink-500">
            점포가 달라도 묶음배송으로 한 번에 받습니다.
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-ink-500 hover:text-brand"
        >
          전체 비우기
        </button>
      </div>

      {/* 묶음배송 안내 배너 */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-brand bg-brand-light p-4">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-base font-bold text-white">
          묶
        </span>
        <div>
          <p className="font-bold text-brand-dark">
            {totals.storeCount}개 점포 상품을 <u>묶음배송 1회</u>로 받습니다
          </p>
          <p className="mt-0.5 text-xs text-ink-700">
            서로 다른 점포의 상품도 점포별 배송비 없이, 묶음배송비{" "}
            {BUNDLE_SHIPPING_FEE.toLocaleString()}원만 청구됩니다.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* 점포별 그룹 */}
        <div className="space-y-5">
          {groups.map((group) => (
            <div key={group.storeId} className="card">
              <header className="flex items-center justify-between border-b border-ink-100 pb-3">
                <div>
                  <h2 className="font-bold">{group.storeName}</h2>
                  <p className="text-xs text-ink-500">{group.marketName}</p>
                </div>
                <span className="text-xs text-ink-500">
                  {group.items.length}개 상품
                </span>
              </header>

              <ul className="divide-y divide-ink-100">
                {group.items.map(({ product, quantity, lineTotal }) => (
                  <li key={product.id} className="flex items-center gap-4 py-4">
                    <div
                      className={`visual-tile ${categoryGradient(product.category)} h-16 w-16 shrink-0 text-2xl`}
                    >
                      {categoryEmoji(product.category)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{product.name}</p>
                      <p className="text-xs text-ink-500">
                        {product.unit} · {product.price.toLocaleString()}원
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          updateQuantity(product.id, quantity - 1)
                        }
                        aria-label="수량 감소"
                        className="h-7 w-7 rounded-md border border-ink-300 text-sm hover:border-ink-500"
                      >
                        −
                      </button>
                      <span className="w-7 text-center text-sm font-semibold">
                        {quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(product.id, quantity + 1)
                        }
                        aria-label="수량 증가"
                        className="h-7 w-7 rounded-md border border-ink-300 text-sm hover:border-ink-500"
                      >
                        +
                      </button>
                    </div>

                    <div className="w-24 text-right text-sm font-bold">
                      {lineTotal.toLocaleString()}원
                    </div>

                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-xs text-ink-500 hover:text-brand"
                    >
                      삭제
                    </button>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end pt-2 text-sm">
                점포 소계{" "}
                <span className="ml-2 font-bold">
                  {group.groupSubtotal.toLocaleString()}원
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 결제 요약 */}
        <aside className="h-fit lg:sticky lg:top-20">
          <div className="card">
            <h3 className="text-lg font-bold">결제 요약</h3>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-500">
                  상품 금액 ({totals.itemCount}개)
                </dt>
                <dd>{totals.subtotal.toLocaleString()}원</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">
                  묶음배송비 (점포 {totals.storeCount}곳)
                </dt>
                <dd>{totals.shipping.toLocaleString()}원</dd>
              </div>
              <div className="flex justify-between border-t border-ink-100 pt-3 text-base">
                <dt className="font-bold">총 결제 금액</dt>
                <dd className="font-extrabold text-brand-dark">
                  {totals.total.toLocaleString()}원
                </dd>
              </div>
            </dl>
            <p className="mt-3 rounded-md bg-ink-100/70 p-2 text-xs text-ink-700">
              점포 {totals.storeCount}곳 / 상품 {totals.itemCount}건이 한 번에
              묶음배송됩니다.
            </p>
            <button
              onClick={handleCheckout}
              className="btn-primary mt-5 w-full"
            >
              {totals.total.toLocaleString()}원 주문하기
            </button>
            <Link
              href="/markets"
              className="mt-2 block text-center text-xs text-ink-500 hover:text-brand"
            >
              + 다른 시장 더 둘러보기
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
