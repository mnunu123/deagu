"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useOrders } from "@/lib/store/OrdersContext";
import type { OrderLine } from "@/lib/types";

const STEPS = [
  { label: "주문 접수", desc: "결제가 완료되었습니다", done: true, active: true },
  { label: "시장 점포 픽업", desc: "각 점포에서 상품을 모읍니다", done: false },
  { label: "묶음 포장", desc: "한 번에 묶어 포장합니다", done: false },
  { label: "배송 출발", desc: "배송지로 출발합니다", done: false },
];

export default function OrderCompletePage() {
  const { lastOrder, isHydrated } = useOrders();

  // 점포별 그룹핑 (OrderLine[] → groups)
  const itemsByStore = useMemo(() => {
    if (!lastOrder) return [];
    const map = new Map<string, OrderLine[]>();
    for (const line of lastOrder.items) {
      const key = `${line.storeName}__${line.marketName}`;
      const arr = map.get(key) ?? [];
      arr.push(line);
      map.set(key, arr);
    }
    return Array.from(map.entries()).map(([key, lines]) => {
      const [storeName, marketName] = key.split("__");
      return {
        storeName,
        marketName,
        lines,
        groupTotal: lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0),
      };
    });
  }, [lastOrder]);

  // 1) 아직 hydration 전
  if (!isHydrated) {
    return (
      <div className="container-page py-20 text-center text-sm text-ink-500">
        주문 정보를 불러오는 중…
      </div>
    );
  }

  // 2) 직접 URL로 들어온 경우 등 — 주문 정보 없음
  if (!lastOrder) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-ink-100 text-3xl">
            🧾
          </div>
          <h1 className="mt-4 text-2xl font-extrabold">
            완료된 주문이 없습니다
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            장바구니에서 상품을 담고 결제를 완료해주세요.
          </p>
          <Link href="/markets" className="btn-primary mt-6">
            시장 둘러보기
          </Link>
        </div>
      </div>
    );
  }

  const isPhone = lastOrder.orderMethod === "phone";

  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto inline-flex h-16 w-16 animate-pop items-center justify-center rounded-full bg-brand-light text-3xl">
          ✓
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
          주문이 접수되었습니다
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          {isPhone && (
            <span className="badge mr-1 bg-yellow-100 text-yellow-900">
              📞 전화주문 대행
            </span>
          )}
          주문번호 <span className="font-mono font-bold">{lastOrder.id}</span>
        </p>
        <p className="mt-1 text-xs text-ink-500">
          예상 도착 시간: <strong>오늘 18:00 이내</strong>
        </p>
      </div>

      {/* 묶음배송 스테퍼 */}
      <section className="mx-auto mt-10 max-w-3xl">
        <h2 className="mb-4 text-sm font-semibold text-ink-700">
          묶음배송 진행 흐름
        </h2>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.label}
              className={`relative rounded-xl border p-4 ${
                s.active
                  ? "border-brand bg-brand-light"
                  : "border-ink-100 bg-white"
              }`}
            >
              <div
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  s.done ? "bg-brand text-white" : "bg-ink-100 text-ink-500"
                }`}
              >
                {s.done ? "✓" : i + 1}
              </div>
              <p
                className={`mt-2 text-sm font-bold ${
                  s.active ? "text-brand-dark" : "text-ink-900"
                }`}
              >
                {s.label}
              </p>
              <p className="mt-1 text-xs text-ink-500">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 주문 요약 */}
      <section className="card mx-auto mt-10 max-w-3xl">
        <header className="flex items-end justify-between border-b border-ink-100 pb-3">
          <h2 className="text-lg font-bold">주문 요약</h2>
          <span className="text-xs text-ink-500">
            점포 {lastOrder.storeCount}곳 · 상품 {lastOrder.items.length}건
          </span>
        </header>
        <ul className="mt-4 divide-y divide-ink-100">
          {itemsByStore.map((group) => (
            <li key={`${group.storeName}-${group.marketName}`} className="py-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">
                  {group.storeName}{" "}
                  <span className="text-xs font-normal text-ink-500">
                    ({group.marketName})
                  </span>
                </p>
                <p className="text-sm font-bold">
                  {group.groupTotal.toLocaleString()}원
                </p>
              </div>
              <p className="mt-1 text-xs text-ink-500">
                {group.lines
                  .map((l) => `${l.productName} ×${l.quantity}`)
                  .join(" · ")}
              </p>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 border-t border-ink-100 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-500">상품 금액</dt>
            <dd>{lastOrder.subtotal.toLocaleString()}원</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-500">묶음배송비</dt>
            <dd>{lastOrder.shippingFee.toLocaleString()}원</dd>
          </div>
          <div className="flex justify-between border-t border-ink-100 pt-2 text-base">
            <dt className="font-bold">총 결제 금액</dt>
            <dd className="font-extrabold text-brand-dark">
              {lastOrder.total.toLocaleString()}원
            </dd>
          </div>
        </dl>
        <div className="mt-4 rounded-md bg-ink-100/70 p-3 text-xs text-ink-700">
          <span className="font-semibold">배송지</span> · {lastOrder.address}
        </div>
      </section>

      {/* Actions */}
      <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/admin/orders" className="btn-outline">
          운영자 화면에서 보기 →
        </Link>
        <Link href="/" className="btn-primary">
          홈으로
        </Link>
      </div>
    </div>
  );
}
