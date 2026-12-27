import { TICKER_ITEMS } from '../data/profile';

export function TickerBand() {
  const loop = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="overflow-hidden bg-[var(--accent)] text-[var(--accent-ink)] py-3.5 rule-t rule-b">
      <div className="flex w-max animate-ticker items-center gap-10">
        {loop.map((item, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold tracking-[0.12em] uppercase">
              {item}
            </span>
            <span className="font-[family-name:var(--font-serif)] italic text-lg opacity-70">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
