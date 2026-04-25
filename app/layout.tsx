import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CartProvider } from "@/lib/store/CartContext";
import { OrdersProvider } from "@/lib/store/OrdersContext";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "대구로 | 전통시장 공동장바구니",
  description:
    "대구 전통시장을 한 번에 장보는 공동장바구니 + 전화주문 대행 플랫폼",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col bg-canvas">
        <OrdersProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </OrdersProvider>
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-100 bg-white">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-bold text-white">
              대
            </span>
            <span className="text-base font-extrabold tracking-tight">
              대구로
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-500">
            대구 전통시장을 한 번에 장보고, 한 번에 묶음배송으로 받는
            공동장바구니 플랫폼입니다.
          </p>
          <p className="mt-3 inline-block rounded-md bg-ink-100 px-2 py-0.5 text-[10px] text-ink-500">
            대학 과제용 프로토타입
          </p>
        </div>

        <FooterCol title="시장">
          <FooterLink href="/markets">시장 둘러보기</FooterLink>
          <FooterLink href="/markets/dalseo">달서시장</FooterLink>
          <FooterLink href="/markets/sinmae">신매시장</FooterLink>
          <FooterLink href="/markets/waryong">와룡시장</FooterLink>
        </FooterCol>

        <FooterCol title="고객 지원">
          <FooterLink href="/phone-order">전화주문 대행 접수</FooterLink>
          <FooterLink href="/cart">공동장바구니</FooterLink>
          <FooterLink href="/admin/orders">운영자 화면</FooterLink>
        </FooterCol>

        <FooterCol title="고객센터">
          <p className="text-base font-bold text-ink-900">053-000-0000</p>
          <p className="text-xs text-ink-500">평일 09:00 ~ 19:00</p>
          <p className="text-xs text-ink-500">주말 09:00 ~ 17:00</p>
        </FooterCol>
      </div>

      <div className="border-t border-ink-100">
        <div className="container-page flex flex-col gap-1 py-4 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Deague Prototype · 대구 지역 전통시장 활성화 프로젝트</p>
          <p>본 화면의 데이터는 시연용 더미입니다.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-700">
        {title}
      </p>
      <div className="mt-3 flex flex-col gap-2">{children}</div>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-xs text-ink-500 transition hover:text-brand"
    >
      {children}
    </Link>
  );
}
