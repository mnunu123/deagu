"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  buildCartGroups,
  calcCartTotals,
  getMarketById,
  getProductsByStore,
  getStoresByMarket,
} from "@/lib/mock";
import { useCart } from "@/lib/store/CartContext";
import { categoryEmoji, categoryGradient, marketEmoji, marketGradient } from "@/lib/visual";
import type { Product } from "@/lib/types";

const CATEGORIES = ["전체", "청과", "채소", "정육", "수산", "반찬", "떡·간식"];

export default function MarketDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const market = getMarketById(params.id);
  if (!market) notFound();

  const stores = getStoresByMarket(params.id);
  const { items, addItem } = useCart();

  // 플로팅 바 합계
  const groups = useMemo(() => buildCartGroups(items), [items]);
  const totals = useMemo(() => calcCartTotals(groups), [groups]);

  // 담기 클릭 시각적 피드백 (productId 기준 잠시 표시)
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);
  useEffect(() => {
    if (!recentlyAdded) return;
    const t = setTimeout(() => setRecentlyAdded(null), 1200);
    return () => clearTimeout(t);
  }, [recentlyAdded]);

  function handleAdd(productId: string) {
    addItem(productId);
    setRecentlyAdded(productId);
  }

  return (
    <div className="pb-32">
      {/* ─── 시장 배너 ─── */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${marketGradient(params.id)}`}>
        <div className="container-page relative py-12">
          <Link
            href="/markets"
            className="text-xs text-ink-700 hover:text-ink-900"
          >
            ← 시장 목록
          </Link>
          <div className="mt-3 flex items-center gap-4">
            <span className="text-6xl drop-shadow-sm">
              {marketEmoji(params.id)}
            </span>
            <div>
              <h1 className="text-3xl font-extrabold text-ink-900">
                {market.name}
              </h1>
              <p className="mt-1 text-sm text-ink-700">
                {market.address} · 운영시간 {market.hours}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-700">
            {market.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {market.tags.map((t) => (
              <span
                key={t}
                className="badge border border-white/60 bg-white/70 text-ink-700"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page py-8">
        {/* 카테고리 탭 */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c, i) => (
            <button
              key={c}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                i === 0
                  ? "border-brand bg-brand text-white"
                  : "border-ink-300 bg-white text-ink-700 hover:border-ink-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* 안내 문구 */}
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-brand-light bg-brand-light/40 px-4 py-3 text-sm text-brand-dark">
          <span className="text-lg">🛒</span>
          <p>
            여러 점포의 상품을 같은 장바구니에 담을 수 있어요. 결제는{" "}
            <strong>한 번</strong>, 배송도 <strong>묶음으로 한 번</strong>이에요.
          </p>
        </div>

        {/* Stores */}
        <div className="mt-8 space-y-10">
          {stores.map((store) => {
            const products = getProductsByStore(store.id);
            return (
              <section key={store.id}>
                <header className="flex items-end justify-between border-b border-ink-100 pb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-extrabold">{store.name}</h2>
                      <span className="badge bg-ink-100 text-ink-700">
                        {store.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-500">
                      {store.description}
                    </p>
                  </div>
                  <span className="text-xs text-ink-500">
                    상품 {products.length}개
                  </span>
                </header>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {products.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onAdd={() => handleAdd(p.id)}
                      justAdded={recentlyAdded === p.id}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Floating cart bar */}
      {totals.itemCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-ink-100 bg-white/95 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur">
          <div className="container-page flex items-center justify-between gap-3 py-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-light text-base">
                🛒
              </span>
              <div>
                <p className="font-semibold text-ink-900">
                  {groups[0]?.storeName}
                  {groups.length > 1 && ` 외 ${groups.length - 1}곳`}
                </p>
                <p className="text-xs text-ink-500">
                  상품 {totals.itemCount}개 · 묶음배송 1회로 받습니다
                </p>
              </div>
              <span className="ml-2 text-base font-extrabold text-brand-dark sm:text-lg">
                {totals.subtotal.toLocaleString()}원
              </span>
            </div>
            <Link href="/cart" className="btn-primary">
              장바구니 보기 →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({
  product,
  onAdd,
  justAdded,
}: {
  product: Product;
  onAdd: () => void;
  justAdded: boolean;
}) {
  const soldOut = !product.inStock;

  return (
    <div className="card flex flex-col p-3 transition hover:shadow-card-hover">
      <div
        className={`visual-tile ${categoryGradient(product.category)} h-28 text-5xl`}
      >
        <span className={justAdded ? "animate-pop" : ""}>
          {categoryEmoji(product.category)}
        </span>
      </div>
      <div className="mt-3 flex-1 px-1">
        <h3 className="text-sm font-bold leading-tight">{product.name}</h3>
        <p className="mt-0.5 text-xs text-ink-500">{product.unit}</p>
        <p className="mt-1.5 text-base font-extrabold text-brand-dark">
          {product.price.toLocaleString()}원
        </p>
      </div>
      <button
        onClick={onAdd}
        disabled={soldOut}
        className={`mt-3 w-full rounded-md px-3 py-2 text-xs font-semibold transition ${
          justAdded
            ? "bg-brand text-white"
            : "border border-brand text-brand hover:bg-brand hover:text-white"
        } disabled:cursor-not-allowed disabled:border disabled:border-ink-300 disabled:bg-ink-100 disabled:text-ink-500 disabled:hover:bg-ink-100 disabled:hover:text-ink-500`}
      >
        {soldOut ? "품절" : justAdded ? "✓ 담겼어요!" : "장바구니 담기"}
      </button>
    </div>
  );
}
