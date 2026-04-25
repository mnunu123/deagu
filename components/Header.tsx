"use client";

import Link from "next/link";
import { useCart } from "@/lib/store/CartContext";

export function Header() {
  const { totalQuantity, isHydrated } = useCart();
  const showBadge = isHydrated && totalQuantity > 0;

  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-dark text-base font-extrabold text-white shadow-sm"
          >
            대
            <span className="absolute -bottom-0.5 -right-0.5 inline-flex h-3 w-3 items-center justify-center rounded-full bg-accent text-[7px]">
              ✦
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight">
              대구로
            </span>
            <span className="hidden text-[10px] text-ink-500 sm:inline">
              전통시장 공동장바구니
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm sm:gap-2">
          <Link
            href="/markets"
            className="rounded-md px-3 py-2 text-ink-700 hover:bg-ink-100"
          >
            시장 둘러보기
          </Link>
          <Link
            href="/phone-order"
            className="rounded-md px-3 py-2 text-ink-700 hover:bg-ink-100"
          >
            전화주문
          </Link>
          <Link
            href="/cart"
            className="relative rounded-md px-3 py-2 text-ink-700 hover:bg-ink-100"
          >
            장바구니
            {showBadge && (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-[20px] animate-pop items-center justify-center rounded-full bg-brand px-1.5 text-[10px] font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </Link>
          <Link
            href="/admin/orders"
            className="ml-1 rounded-md border border-ink-300 bg-white px-3 py-2 text-ink-700 hover:border-ink-500"
          >
            운영자
          </Link>
        </nav>
      </div>
    </header>
  );
}
