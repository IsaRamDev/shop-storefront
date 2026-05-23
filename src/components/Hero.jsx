/**
 * Minimal editorial hero banner for the storefront.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream-50 py-16 sm:py-20 px-6 rounded-3xl mb-8">
      {/* Decorative rings */}
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border border-cream-50/5" />
      <div className="absolute -right-8 -top-8  w-48 h-48 rounded-full border border-cream-50/5" />
      <div className="absolute -left-12 -bottom-12 w-56 h-56 rounded-full border border-cream-50/5" />

      <div className="relative max-w-xl">
        <p className="text-[10px] tracking-[0.3em] text-cream-200/60 uppercase mb-4 font-sans">
          New Season · 2025 Collection
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl leading-tight mb-4">
          Thoughtfully<br />
          <em>curated</em> goods
        </h2>
        <p className="text-sm text-cream-200/70 leading-relaxed mb-8 max-w-sm">
          Discover pieces worth keeping. From everyday essentials to statement finds — all in one place.
        </p>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 bg-terra text-white text-xs font-medium px-4 py-2 rounded-full">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            Free shipping over $75
          </span>
          <span className="text-xs text-cream-200/50 font-mono">30-day returns</span>
        </div>
      </div>
    </section>
  )
}
