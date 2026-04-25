"use client";

import { useMemo, useState } from "react";
import { getAllOrders } from "@/lib/mock";
import { useOrders } from "@/lib/store/OrdersContext";
import type {
  DeliveryStatus,
  Order,
  OrderMethod,
  OrderStatus,
} from "@/lib/types";

// ============================================================================
// 운영자용 주문 관리 대시보드
// - 주문 방식 / 주문 상태 / 배송 상태가 한 화면에 정리되어 보이도록 구성
// - 필터: 주문 방식별, 주문 상태별
// ============================================================================

const ALL = "전체" as const;
type MethodFilter = typeof ALL | OrderMethod;
type StatusFilter = typeof ALL | OrderStatus;

// ─── 라벨 / 색상 매핑 ───────────────────────────────────────────────────────
const METHOD_LABEL: Record<OrderMethod, string> = {
  app: "앱 주문",
  phone: "전화주문 대행",
};
const METHOD_ICON: Record<OrderMethod, string> = {
  app: "📱",
  phone: "📞",
};
const METHOD_BADGE: Record<OrderMethod, string> = {
  app: "bg-blue-100 text-blue-800",
  phone: "bg-yellow-100 text-yellow-900",
};

const STATUS_BADGE: Record<OrderStatus, string> = {
  접수: "bg-ink-100 text-ink-700",
  확인: "bg-blue-100 text-blue-800",
  완료: "bg-green-100 text-green-800",
  취소: "bg-red-100 text-red-700",
};

const DELIVERY_BADGE: Record<DeliveryStatus, string> = {
  대기: "bg-ink-100 text-ink-700",
  픽업중: "bg-yellow-100 text-yellow-900",
  배송중: "bg-blue-100 text-blue-800",
  배송완료: "bg-green-100 text-green-800",
};

const STATUS_OPTIONS: OrderStatus[] = ["접수", "확인", "완료", "취소"];
const METHOD_OPTIONS: OrderMethod[] = ["app", "phone"];

// ─── 페이지 본체 ─────────────────────────────────────────────────────────────
export default function AdminOrdersPage() {
  const mockOrders = getAllOrders();
  const { liveOrders } = useOrders();

  // 시연 중 새로 만든 주문(앱 결제 / 전화 접수)은 최상단에 표시
  const allOrders = useMemo<Order[]>(
    () => [...liveOrders, ...mockOrders],
    [liveOrders, mockOrders],
  );

  // KPI를 통합 데이터로 재계산
  const kpis = useMemo(() => {
    const inProgress = allOrders.filter(
      (o) => o.status !== "취소" && o.deliveryStatus !== "배송완료",
    ).length;
    const phone = allOrders.filter((o) => o.orderMethod === "phone").length;
    const revenue = allOrders
      .filter((o) => o.status !== "취소")
      .reduce((s, o) => s + o.total, 0);
    return {
      todayOrders: allOrders.length,
      inProgressOrders: inProgress,
      phoneOrders: phone,
      todayRevenue: revenue,
    };
  }, [allOrders]);

  const liveIdSet = useMemo(
    () => new Set(liveOrders.map((o) => o.id)),
    [liveOrders],
  );

  const [methodFilter, setMethodFilter] = useState<MethodFilter>(ALL);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(ALL);

  const filteredOrders = useMemo(() => {
    return allOrders.filter((o) => {
      if (methodFilter !== ALL && o.orderMethod !== methodFilter) return false;
      if (statusFilter !== ALL && o.status !== statusFilter) return false;
      return true;
    });
  }, [allOrders, methodFilter, statusFilter]);

  return (
    <div className="container-page py-10">
      {/* Header */}
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            주문 관리 대시보드
          </h1>
          <p className="mt-1 text-ink-500">
            대구로 운영자·시장 지원 인력이 주문 현황을 한눈에 확인합니다.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent-light px-3 py-1 text-xs font-medium text-accent-dark">
            <span aria-hidden>💡</span>
            모든 주문은 묶음배송 1회로 처리 — 배송 효율을 높이고 매출은 지역
            시장으로 직결됩니다
          </div>
        </div>
        <span className="hidden text-xs text-ink-500 sm:inline">
          마지막 업데이트 · 방금 전
        </span>
      </header>

      {/* KPI 카드 */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="오늘의 주문"
          value={`${kpis.todayOrders}건`}
          sub="전체 접수 건수"
        />
        <KpiCard
          label="처리 진행 중"
          value={`${kpis.inProgressOrders}건`}
          sub="픽업 / 배송 진행"
          accent
        />
        <KpiCard
          label="전화주문 대행"
          value={`${kpis.phoneOrders}건`}
          sub={`전체 주문의 ${pct(kpis.phoneOrders, kpis.todayOrders)}%`}
        />
        <KpiCard
          label="오늘 매출"
          value={`₩${kpis.todayRevenue.toLocaleString()}`}
          sub="취소 제외"
        />
      </section>

      {/* 필터 */}
      <section className="mt-8 space-y-3 rounded-xl border border-ink-100 bg-white p-4">
        <FilterRow label="주문 방식">
          <Chip
            label="전체"
            active={methodFilter === ALL}
            onClick={() => setMethodFilter(ALL)}
          />
          {METHOD_OPTIONS.map((m) => (
            <Chip
              key={m}
              label={`${METHOD_ICON[m]} ${METHOD_LABEL[m]}`}
              active={methodFilter === m}
              onClick={() => setMethodFilter(m)}
            />
          ))}
        </FilterRow>
        <FilterRow label="주문 상태">
          <Chip
            label="전체"
            active={statusFilter === ALL}
            onClick={() => setStatusFilter(ALL)}
          />
          {STATUS_OPTIONS.map((s) => (
            <Chip
              key={s}
              label={s}
              active={statusFilter === s}
              onClick={() => setStatusFilter(s)}
            />
          ))}
        </FilterRow>
      </section>

      {/* 최근 주문 목록 */}
      <section className="mt-6">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-lg font-bold">최근 주문 목록</h2>
          <span className="text-xs text-ink-500">
            전체 {allOrders.length}건 중 <strong>{filteredOrders.length}건</strong>{" "}
            표시
          </span>
        </div>

        {filteredOrders.length === 0 ? (
          <EmptyState
            onReset={() => {
              setMethodFilter(ALL);
              setStatusFilter(ALL);
            }}
          />
        ) : (
          <OrdersTable orders={filteredOrders} liveIds={liveIdSet} />
        )}
      </section>
    </div>
  );
}

// ─── KPI 카드 ────────────────────────────────────────────────────────────────
function KpiCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`card ${
        accent ? "border-brand bg-brand-light/40" : ""
      }`}
    >
      <p className="text-xs font-semibold text-ink-500">{label}</p>
      <p
        className={`mt-1 text-2xl font-extrabold ${
          accent ? "text-brand-dark" : "text-ink-900"
        }`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-ink-500">{sub}</p>
    </div>
  );
}

// ─── 필터 칩 ────────────────────────────────────────────────────────────────
function FilterRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-20 shrink-0 text-xs font-semibold text-ink-500">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1 text-xs transition ${
        active
          ? "border-brand bg-brand text-white"
          : "border-ink-300 bg-white text-ink-700 hover:border-ink-500"
      }`}
    >
      {label}
    </button>
  );
}

// ─── 주문 테이블 ─────────────────────────────────────────────────────────────
function OrdersTable({
  orders,
  liveIds,
}: {
  orders: Order[];
  liveIds: Set<string>;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-ink-100 bg-white shadow-card">
      <table className="min-w-full text-sm">
        <thead className="bg-ink-100/60 text-left text-xs text-ink-700">
          <tr>
            <Th>주문번호</Th>
            <Th>주문 방식</Th>
            <Th>시장</Th>
            <Th>점포 수</Th>
            <Th className="text-right">주문 금액</Th>
            <Th>주문 상태</Th>
            <Th>배송 상태</Th>
            <Th>접수 시각</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {orders.map((o) => {
            const isNew = liveIds.has(o.id);
            return (
            <tr
              key={o.id}
              className={`hover:bg-ink-100/40 ${
                isNew ? "bg-brand-light/30" : ""
              }`}
            >
              <Td className="font-mono text-xs">
                {isNew && (
                  <span className="badge mr-1 bg-brand text-white">NEW</span>
                )}
                {o.id}
              </Td>

              <Td>
                <span className={`badge ${METHOD_BADGE[o.orderMethod]}`}>
                  {METHOD_ICON[o.orderMethod]} {METHOD_LABEL[o.orderMethod]}
                </span>
              </Td>

              <Td>{o.marketName}</Td>

              <Td>
                <span className="text-ink-700">{o.storeCount}곳</span>
              </Td>

              <Td className="text-right font-bold">
                {o.total.toLocaleString()}원
              </Td>

              <Td>
                <span className={`badge ${STATUS_BADGE[o.status]}`}>
                  {o.status}
                </span>
              </Td>

              <Td>
                {o.status === "취소" ? (
                  <span className="text-xs text-ink-300">—</span>
                ) : (
                  <span className={`badge ${DELIVERY_BADGE[o.deliveryStatus]}`}>
                    {o.deliveryStatus}
                  </span>
                )}
              </Td>

              <Td className="text-xs text-ink-500">{formatTime(o.createdAt)}</Td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Th({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <th className={`px-4 py-3 font-semibold ${className}`}>{children}</th>;
}

function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={`px-4 py-3 align-middle ${className}`}>{children}</td>;
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-xl border border-dashed border-ink-300 bg-white p-12 text-center">
      <p className="text-sm text-ink-500">조건에 맞는 주문이 없습니다.</p>
      <button
        onClick={onReset}
        className="mt-3 text-xs font-semibold text-brand hover:underline"
      >
        필터 초기화
      </button>
    </div>
  );
}

// ─── 유틸 ────────────────────────────────────────────────────────────────────
function pct(part: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((part / total) * 100);
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  if (isToday) return `오늘 ${hh}:${mm}`;
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${mo}/${dd} ${hh}:${mm}`;
}
