import Link from "next/link";
import { MARKETS, PRODUCTS, STORES } from "@/lib/mock";
import { marketEmoji, marketGradient, marketTone } from "@/lib/visual";

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-light via-canvas to-canvas">
        {/* 데코: 시장 이모지 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 items-center justify-center opacity-90 lg:flex"
        >
          <div className="grid grid-cols-3 gap-3 text-5xl">
            <Tile bg="from-rose-100 to-orange-100">🍎</Tile>
            <Tile bg="from-lime-100 to-emerald-100">🥬</Tile>
            <Tile bg="from-rose-100 to-pink-100">🥩</Tile>
            <Tile bg="from-sky-100 to-blue-100">🐟</Tile>
            <Tile bg="from-amber-100 to-yellow-100">🍱</Tile>
            <Tile bg="from-pink-100 to-fuchsia-100">🍡</Tile>
          </div>
        </div>

        <div className="container-page relative py-16 sm:py-24">
          <div className="max-w-2xl">
            <span className="badge bg-brand text-white">
              대구 전통시장 공식 협력 프로젝트
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
              여러 시장, 여러 점포.
              <br />
              <span className="text-brand">한 번에 장바구니에.</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-700">
              달서시장의 청과, 신매시장의 떡, 와룡시장의 활어까지 —
              <br className="hidden sm:block" />
              <strong>공동장바구니</strong>에 담고{" "}
              <strong>한 번에 묶음배송</strong>으로 받아보세요.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/markets" className="btn-primary">
                시장 둘러보기 →
              </Link>
              <Link href="/phone-order" className="btn-outline">
                📞 전화로 주문 접수
              </Link>
            </div>

            {/* 통계 스트립 */}
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-ink-100 pt-6">
              <Stat label="협력 시장" value={`${MARKETS.length}곳`} />
              <Stat label="입점 점포" value={`${STORES.length}곳`} />
              <Stat label="신선 상품" value={`${PRODUCTS.length}+`} />
            </dl>
          </div>
        </div>
      </section>

      {/* ─── 미션 — 왜 필요한 플랫폼인가 ──────────────────────────────── */}
      <section className="container-page py-14">
        <div className="max-w-3xl">
          <span className="badge bg-accent-light text-accent-dark">
            왜 필요한가요
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            지역 상권과 시민 소비를 잇는 플랫폼
          </h2>
          <p className="mt-2 leading-relaxed text-ink-700">
            흩어져 있는 전통시장 점포를 하나의 장바구니로 묶고,
            디지털이 어려운 상인의 매출 기회까지 지킵니다.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            tag="시민 편의"
            icon="🛒"
            title="여러 점포를 한 번에"
            desc="흩어진 시장 점포를 일일이 다닐 필요 없이, 한 장바구니로 한 번에 주문합니다."
          />
          <FeatureCard
            tag="배송 효율"
            icon="📦"
            title="묶음배송으로 한 번에"
            desc="점포별 배송비와 차량 운행을 줄여, 시민 부담은 줄이고 운영 효율은 높입니다."
          />
          <FeatureCard
            tag="상인 지원"
            icon="📞"
            title="디지털 취약 상인도 함께"
            desc="앱이 어려운 상인은 전화로 들어온 주문을 대신 입력받아 시스템에 자동 연동합니다."
          />
          <FeatureCard
            tag="지역 상권"
            icon="🏪"
            title="매출은 시장으로 직결"
            desc="결제 금액이 그대로 시장 점포로 흘러, 동네 상권의 매출 기반을 함께 지킵니다."
          />
        </div>
      </section>

      {/* ─── 협력 시장 미리보기 (실제 mock 데이터) ────────────────────── */}
      <section className="bg-white">
        <div className="container-page py-14">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                지금 둘러볼 수 있는 시장
              </h2>
              <p className="mt-1 text-sm text-ink-500">
                대구 지역의 협력 전통시장 {MARKETS.length}곳입니다.
              </p>
            </div>
            <Link
              href="/markets"
              className="text-sm text-brand hover:underline"
            >
              전체 보기 →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MARKETS.map((m) => (
              <Link
                key={m.id}
                href={`/markets/${m.id}`}
                className="card group overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div
                  className={`visual-tile ${marketGradient(m.id)} h-32 text-6xl`}
                >
                  <span className="drop-shadow-sm">{marketEmoji(m.id)}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3
                        className={`text-lg font-extrabold ${marketTone(m.id)}`}
                      >
                        {m.name}
                      </h3>
                      <p className="text-xs text-ink-500">
                        대구 {m.region} · 점포 {m.storeCount}곳
                      </p>
                    </div>
                    <span className="text-xs text-ink-300 group-hover:text-brand">
                      →
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-ink-700">
                    {m.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {m.tags.slice(0, 3).map((t) => (
                      <span key={t} className="badge bg-ink-100 text-ink-700">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 이용 흐름 ────────────────────────────────────────────────── */}
      <section className="bg-canvas">
        <div className="container-page py-14">
          <h2 className="text-2xl font-extrabold tracking-tight">
            이렇게 이용해요
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Step n={1} title="시장 선택" desc="둘러볼 전통시장을 고릅니다." />
            <Step n={2} title="상품 담기" desc="여러 점포의 상품을 한 장바구니에 담습니다." />
            <Step n={3} title="한 번에 결제" desc="묶음배송비 한 번으로 결제합니다." />
            <Step n={4} title="묶음배송 수령" desc="모은 상품을 한 번에 받습니다." />
          </ol>
        </div>
      </section>
    </>
  );
}

// ─── 부속 컴포넌트 ──────────────────────────────────────────────────────────

function Tile({ children, bg }: { children: React.ReactNode; bg: string }) {
  return (
    <div
      className={`visual-tile h-20 w-20 bg-gradient-to-br ${bg} shadow-card`}
    >
      {children}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-ink-500">{label}</dt>
      <dd className="mt-0.5 text-xl font-extrabold text-ink-900">{value}</dd>
    </div>
  );
}

function FeatureCard({
  tag,
  icon,
  title,
  desc,
}: {
  tag: string;
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="card transition hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="flex items-center gap-2">
        <span className="badge bg-brand-light text-brand-dark">{tag}</span>
        <span className="text-xl" aria-hidden>
          {icon}
        </span>
      </div>
      <h3 className="mt-3 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-700">{desc}</p>
    </div>
  );
}

function Step({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <li className="card flex flex-col">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
        {n}
      </span>
      <h4 className="mt-3 font-bold">{title}</h4>
      <p className="mt-1 text-sm text-ink-500">{desc}</p>
    </li>
  );
}
