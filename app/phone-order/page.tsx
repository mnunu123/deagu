"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  BUNDLE_SHIPPING_FEE,
  MARKETS,
  getProductsByStore,
  getStoresByMarket,
} from "@/lib/mock";
import { useOrders } from "@/lib/store/OrdersContext";
import type { MarketId, OrderLine, Product, StoreId } from "@/lib/types";

// ============================================================================
// 전화주문 대행 접수 화면
// 사용 주체: 전통시장 상인 또는 플랫폼 지원 인력
// 목적     : 전화로 받은 주문을 고객 대신 입력해 플랫폼에 등록
// ============================================================================

interface OrderRow {
  rowId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

let rowSeq = 0;
const newRow = (preset?: Partial<OrderRow>): OrderRow => ({
  rowId: `row-${++rowSeq}`,
  name: "",
  quantity: 1,
  unitPrice: 0,
  ...preset,
});

export default function PhoneOrderIntakePage() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [marketId, setMarketId] = useState<MarketId | "">("");
  const [storeId, setStoreId] = useState<StoreId | "">("");
  const [rows, setRows] = useState<OrderRow[]>([newRow()]);
  const [requestNote, setRequestNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"현금" | "카드" | "계좌이체">("현금");
  const [submitted, setSubmitted] = useState<{
    receiptNo: string;
    name: string;
  } | null>(null);

  const { createOrder } = useOrders();

  const stores = useMemo(
    () => (marketId ? getStoresByMarket(marketId) : []),
    [marketId],
  );
  const storeProducts = useMemo(
    () => (storeId ? getProductsByStore(storeId) : []),
    [storeId],
  );
  const subtotal = useMemo(
    () => rows.reduce((s, r) => s + r.quantity * r.unitPrice, 0),
    [rows],
  );
  const validRowCount = rows.filter((r) => r.name.trim() !== "").length;

  function handleMarketChange(value: string) {
    setMarketId(value as MarketId);
    setStoreId(""); // cascade: 시장 변경 시 점포 초기화
  }

  function quickAddProduct(p: Product) {
    setRows((prev) => [
      // 비어있는 입력행은 제거하고 그 자리에 추가
      ...prev.filter((r) => r.name.trim() !== "" || r.unitPrice > 0),
      newRow({
        name: `${p.name} (${p.unit})`,
        quantity: 1,
        unitPrice: p.price,
      }),
    ]);
  }

  function addEmptyRow() {
    setRows((prev) => [...prev, newRow()]);
  }
  function removeRow(rowId: string) {
    setRows((prev) =>
      prev.length > 1 ? prev.filter((r) => r.rowId !== rowId) : prev,
    );
  }
  function updateRow(rowId: string, patch: Partial<OrderRow>) {
    setRows((prev) =>
      prev.map((r) => (r.rowId === rowId ? { ...r, ...patch } : r)),
    );
  }

  function resetForm() {
    setCustomerName("");
    setCustomerPhone("");
    setAddress("");
    setMarketId("");
    setStoreId("");
    setRows([newRow()]);
    setRequestNote("");
    setPaymentMethod("현금");
    setSubmitted(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (validRowCount === 0) {
      alert("주문 상품을 1개 이상 입력해주세요.");
      return;
    }

    const market = MARKETS.find((m) => m.id === marketId);
    const store = stores.find((s) => s.id === storeId);
    if (!market || !store) {
      alert("시장과 점포를 선택해주세요.");
      return;
    }

    // 입력된 행을 OrderLine으로 변환
    const orderLines: OrderLine[] = rows
      .filter((r) => r.name.trim() !== "")
      .map((r) => ({
        productId: r.rowId,
        productName: r.name.trim(),
        storeName: store.name,
        marketName: market.name,
        unit: "수량",
        unitPrice: r.unitPrice,
        quantity: r.quantity,
      }));

    const subtotalAmt = orderLines.reduce(
      (s, l) => s + l.unitPrice * l.quantity,
      0,
    );

    // OrdersContext에 등록 → 운영자 대시보드에 즉시 반영됨
    const order = createOrder({
      orderMethod: "phone",
      customerName,
      customerPhone,
      address,
      marketName: market.name,
      storeCount: 1,
      items: orderLines,
      subtotal: subtotalAmt,
      shippingFee: BUNDLE_SHIPPING_FEE,
      total: subtotalAmt + BUNDLE_SHIPPING_FEE,
    });

    setSubmitted({ receiptNo: order.id, name: customerName || "고객" });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (submitted) {
    return (
      <SuccessView
        receiptNo={submitted.receiptNo}
        name={submitted.name}
        onReset={resetForm}
      />
    );
  }

  const selectedMarketName =
    MARKETS.find((m) => m.id === marketId)?.name ?? "—";
  const selectedStoreName =
    stores.find((s) => s.id === storeId)?.name ?? "—";

  return (
    <div className="bg-ink-100/40">
      <div className="container-page py-8 sm:py-10">
        {/* ───── 페이지 헤더 / 설명 ───── */}
        <div className="rounded-xl border border-ink-100 bg-white p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge bg-brand text-white">상인 · 지원 인력 전용</span>
            <span className="badge bg-accent-light text-accent-dark">
              디지털 취약 상인 지원 도구
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight">
            전화로 받은 주문을 대신 입력합니다
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-700">
            앱 사용이 어려운 <strong>전통시장 상인</strong>도, 디지털이 낯선{" "}
            <strong>어르신 손님</strong>도 — 전화 한 통이면 대구로 시스템에
            주문이 자동 등록됩니다. 디지털 격차로 잃을 수 있던{" "}
            <strong>매출 기회를 지키는 일</strong>입니다.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Step n={1} title="전화로 주문 받기" desc="고객이 원하는 상품을 듣습니다" />
            <Step n={2} title="이 화면에서 입력" desc="아래 양식을 채워 접수합니다" />
            <Step n={3} title="플랫폼이 묶음배송" desc="상인은 상품 준비만 하면 됩니다" />
          </div>
        </div>

        {/* ───── 폼 ───── */}
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]"
        >
          {/* 좌측: 입력 영역 */}
          <div className="space-y-6">
            <Section number={1} title="고객 정보">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="고객 이름" required>
                  <input
                    className="input"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="예) 홍길동"
                  />
                </Field>
                <Field label="연락처" required>
                  <input
                    className="input"
                    required
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="010-0000-0000"
                  />
                </Field>
                <Field label="배송지 주소" required className="sm:col-span-2">
                  <input
                    className="input"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="대구광역시 ○○구 ○○로 ○○"
                  />
                </Field>
              </div>
            </Section>

            <Section number={2} title="시장 · 점포 선택">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="시장" required>
                  <select
                    className="input"
                    required
                    value={marketId}
                    onChange={(e) => handleMarketChange(e.target.value)}
                  >
                    <option value="">시장을 선택하세요</option>
                    {MARKETS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.region})
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="점포" required>
                  <select
                    className="input"
                    required
                    value={storeId}
                    onChange={(e) => setStoreId(e.target.value as StoreId)}
                    disabled={!marketId}
                  >
                    <option value="">
                      {marketId ? "점포를 선택하세요" : "시장을 먼저 선택하세요"}
                    </option>
                    {stores.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.category})
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </Section>

            <Section number={3} title="주문 상품">
              {/* 점포 상품 빠른 선택 */}
              {storeProducts.length > 0 && (
                <div className="mb-4 rounded-lg border border-ink-100 bg-ink-100/40 p-3">
                  <p className="text-xs font-semibold text-ink-700">
                    이 점포의 상품 빠르게 담기
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {storeProducts.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => quickAddProduct(p)}
                        className="inline-flex items-center gap-1 rounded-full border border-ink-300 bg-white px-3 py-1 text-xs hover:border-brand hover:text-brand"
                      >
                        + {p.name}{" "}
                        <span className="text-ink-500">
                          ({p.price.toLocaleString()}원)
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="text-left text-xs text-ink-500">
                    <tr>
                      <th className="pb-2 pr-2 font-medium">상품명</th>
                      <th className="w-20 pb-2 pr-2 font-medium">수량</th>
                      <th className="w-28 pb-2 pr-2 font-medium">단가(원)</th>
                      <th className="w-28 pb-2 pr-2 text-right font-medium">금액</th>
                      <th className="w-12 pb-2"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100">
                    {rows.map((r) => (
                      <tr key={r.rowId}>
                        <td className="py-2 pr-2">
                          <input
                            className="input"
                            placeholder="예) 사과 1박스, 시금치 한 단"
                            value={r.name}
                            onChange={(e) =>
                              updateRow(r.rowId, { name: e.target.value })
                            }
                          />
                        </td>
                        <td className="py-2 pr-2">
                          <input
                            type="number"
                            min={1}
                            className="input"
                            value={r.quantity}
                            onChange={(e) =>
                              updateRow(r.rowId, {
                                quantity: Math.max(1, Number(e.target.value) || 1),
                              })
                            }
                          />
                        </td>
                        <td className="py-2 pr-2">
                          <input
                            type="number"
                            min={0}
                            step={500}
                            className="input"
                            value={r.unitPrice}
                            onChange={(e) =>
                              updateRow(r.rowId, {
                                unitPrice: Math.max(0, Number(e.target.value) || 0),
                              })
                            }
                          />
                        </td>
                        <td className="py-2 pr-2 text-right text-sm font-semibold">
                          {(r.quantity * r.unitPrice).toLocaleString()}원
                        </td>
                        <td className="py-2">
                          <button
                            type="button"
                            onClick={() => removeRow(r.rowId)}
                            disabled={rows.length === 1}
                            className="text-xs text-ink-500 hover:text-brand disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            삭제
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button
                type="button"
                onClick={addEmptyRow}
                className="mt-3 text-xs font-semibold text-brand hover:underline"
              >
                + 상품 한 줄 더 추가
              </button>
            </Section>

            <Section number={4} title="요청사항 · 결제">
              <Field
                label="요청 메모"
                hint="고객이 통화 중 남긴 추가 요청사항을 적어주세요."
              >
                <textarea
                  rows={4}
                  className="input resize-none"
                  value={requestNote}
                  onChange={(e) => setRequestNote(e.target.value)}
                  placeholder="예) 사과는 깨끗한 걸로, 김치는 매운 거 빼고 부탁한다고 함"
                />
              </Field>
              <Field label="결제 방법">
                <div className="flex flex-wrap gap-2 text-sm">
                  {(["현금", "카드", "계좌이체"] as const).map((m) => (
                    <label
                      key={m}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 transition ${
                        paymentMethod === m
                          ? "border-brand bg-brand-light text-brand-dark"
                          : "border-ink-300 bg-white hover:border-ink-500"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === m}
                        onChange={() => setPaymentMethod(m)}
                        className="hidden"
                      />
                      {m}
                    </label>
                  ))}
                </div>
              </Field>
            </Section>
          </div>

          {/* 우측: 실시간 미리보기 + 접수 버튼 */}
          <aside className="h-fit lg:sticky lg:top-20">
            <div className="card">
              <h3 className="text-base font-bold">실시간 접수 미리보기</h3>
              <p className="mt-1 text-xs text-ink-500">
                고객과 다시 한 번 확인하신 후 접수해주세요.
              </p>
              <dl className="mt-4 space-y-2 text-sm">
                <PreviewRow label="고객" value={customerName || "—"} />
                <PreviewRow label="연락처" value={customerPhone || "—"} />
                <PreviewRow label="시장" value={selectedMarketName} />
                <PreviewRow label="점포" value={selectedStoreName} />
                <PreviewRow label="상품 수" value={`${validRowCount}건`} />
                <PreviewRow label="결제" value={paymentMethod} />
                <div className="flex justify-between border-t border-ink-100 pt-3 text-base">
                  <dt className="font-bold">상품 소계</dt>
                  <dd className="font-extrabold text-brand-dark">
                    {subtotal.toLocaleString()}원
                  </dd>
                </div>
              </dl>
              <button type="submit" className="btn-primary mt-5 w-full">
                접수 완료하기
              </button>
              <p className="mt-2 text-center text-[11px] text-ink-500">
                접수 즉시 운영자 대시보드의 [전화 접수] 탭에 표시됩니다.
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-ink-100 bg-white p-4 text-xs text-ink-700">
              <p className="mb-1 font-semibold text-ink-900">
                입력이 어려우신가요?
              </p>
              내선 100 · 콜센터 매니저 김OO
              <br />
              운영시간 평일 09:00 ~ 19:00
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}

// ─── 보조 컴포넌트 ───────────────────────────────────────────────────────────

function Section({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="card">
      <header className="mb-4 flex items-center gap-2">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
          {number}
        </span>
        <h2 className="text-lg font-bold">{title}</h2>
      </header>
      {children}
    </section>
  );
}

function Field({
  label,
  required,
  hint,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label className="flex items-center gap-1 text-sm font-semibold text-ink-900">
        {label}
        {required && <span className="text-brand">*</span>}
      </label>
      {hint && <p className="mt-1 text-xs text-ink-500">{hint}</p>}
      <div className="mt-2">{children}</div>
    </div>
  );
}

function PreviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 text-sm">
      <dt className="text-ink-500">{label}</dt>
      <dd className="truncate text-right font-medium text-ink-900">{value}</dd>
    </div>
  );
}

function Step({
  n,
  title,
  desc,
}: {
  n: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-lg border border-ink-100 p-3">
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-light text-xs font-bold text-brand-dark">
        {n}
      </span>
      <p className="mt-1.5 text-sm font-semibold">{title}</p>
      <p className="text-xs text-ink-500">{desc}</p>
    </div>
  );
}

function SuccessView({
  receiptNo,
  name,
  onReset,
}: {
  receiptNo: string;
  name: string;
  onReset: () => void;
}) {
  return (
    <div className="container-page py-16">
      <div className="card mx-auto max-w-2xl text-center">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-3xl">
          ✓
        </div>
        <h1 className="mt-4 text-2xl font-extrabold">접수가 완료되었습니다</h1>
        <p className="mt-2 text-sm text-ink-500">
          {name}님의 전화주문이 정상적으로 등록되었습니다. 운영자 대시보드의{" "}
          <strong>[전화 접수]</strong> 탭에서 진행 상황을 확인하실 수 있습니다.
        </p>
        <p className="mt-4 inline-block rounded-md bg-ink-100 px-4 py-1.5 font-mono text-sm">
          접수번호 {receiptNo}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button onClick={onReset} className="btn-outline">
            다른 주문 접수하기
          </button>
          <Link href="/admin/orders" className="btn-primary">
            운영자 대시보드 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
