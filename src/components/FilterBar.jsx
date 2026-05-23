import { formatCategory } from '../utils/formatters'

const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating',     label: 'Top Rated' },
  { value: 'name',       label: 'Name A–Z' },
]

/**
 * Category pill tabs + sort dropdown.
 */
export default function FilterBar({ categories, activeCategory, onCategory, sortBy, onSort, count }) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 py-4">

      {/* Category pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-150 border whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-ink text-cream-50 border-ink'
                : 'bg-transparent text-ink-muted border-cream-200 hover:border-ink-faint hover:text-ink-light'
            }`}
          >
            {formatCategory(cat)}
          </button>
        ))}
      </div>

      {/* Right: count + sort */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <span className="text-xs text-ink-muted font-mono">{count} products</span>

        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => onSort(e.target.value)}
            className="appearance-none bg-cream-100 border border-cream-200 text-ink text-xs rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-terra cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <svg
            className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-ink-muted"
            width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

    </div>
  )
}
