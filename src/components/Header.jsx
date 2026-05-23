import { useCart } from '../context/CartContext'

/**
 * Top navigation bar with brand name, search input, and cart trigger.
 */
export default function Header({ search, onSearchChange, onCartOpen }) {
  const { totals } = useCart()

  return (
    <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 gap-4">

        {/* Brand */}
        <div className="flex-shrink-0">
          <h1 className="font-serif text-2xl font-bold tracking-tight text-ink">
            HAVEN
          </h1>
          <p className="text-[9px] tracking-[0.25em] text-ink-muted uppercase -mt-1 font-sans">
            curated goods
          </p>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-md hidden sm:block">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
            width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            placeholder="Search products…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-cream-100 border border-cream-200 rounded-full pl-9 pr-4 py-2 text-sm text-ink placeholder-ink-faint focus:outline-none focus:border-terra focus:ring-1 focus:ring-terra/30 transition-all"
          />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Mobile search icon */}
          <button className="sm:hidden p-2 rounded-full hover:bg-cream-100 text-ink-light transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/* Cart button */}
          <button
            onClick={onCartOpen}
            className="relative flex items-center gap-2 px-3 py-2 rounded-full bg-ink text-cream-50 hover:bg-ink-light transition-colors text-sm font-medium"
            aria-label={`Open cart, ${totals.count} items`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            {totals.count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-5 h-5 rounded-full bg-terra text-[10px] font-bold text-white animate-scale-in">
                {totals.count > 99 ? '99+' : totals.count}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  )
}
