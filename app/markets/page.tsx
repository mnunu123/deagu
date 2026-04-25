import Link from "next/link";
import { getAllMarkets } from "@/lib/mock";
import { marketEmoji, marketGradient, marketTone } from "@/lib/visual";

const REGIONS = ["전체", "달서구", "수성구", "중구", "북구"];

export default function MarketsPage() {
  const markets = getAllMarkets();

  return (
    <div className="container-page py-10">
      <div className="flex flex-col gap-2">
        <span className="badge w-fit bg-brand-light text-brand-dark">
          전통시장 둘러보기
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight">
          대구의 전통시장을 한곳에서 만나보세요
        </h1>
        <p className="text-ink-500">
          시장을 선택하면 점포와 신선한 상품을 둘러볼 수 있습니다.
        </p>
      </div>

      {/* Filter / Search */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {REGIONS.map((r, i) => (
          <button
            key={r}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              i === 0
                ? "border-brand bg-brand text-white"
                : "border-ink-300 bg-white text-ink-700 hover:border-ink-500"
            }`}
          >
            {r}
          </button>
        ))}
        <div className="flex-1" />
        <input
          type="text"
          placeholder="🔍 시장 이름으로 검색"
          className="input max-w-xs"
        />
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {markets.map((m) => (
          <Link
            key={m.id}
            href={`/markets/${m.id}`}
            className="card group overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-card-hover"
          >
            <div
              className={`visual-tile ${marketGradient(m.id)} h-36 text-7xl`}
            >
              <span className="drop-shadow-sm">{marketEmoji(m.id)}</span>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className={`text-lg font-extrabold ${marketTone(m.id)}`}>
                    {m.name}
                  </h3>
                  <p className="text-xs text-ink-500">
                    대구 {m.region} · 점포 {m.storeCount.toLocaleString()}곳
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
                {m.tags.map((t) => (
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
  );
}
