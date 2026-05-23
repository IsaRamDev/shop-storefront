import ProductCard from './ProductCard'

function SkeletonCard() {
  return (
    <div className="bg-white border border-cream-200 rounded-2xl overflow-hidden animate-pulse">
      <div className="bg-cream-100 aspect-square" />
      <div className="p-4 space-y-2">
        <div className="h-3 w-20 bg-cream-200 rounded" />
        <div className="h-4 bg-cream-200 rounded" />
        <div className="h-4 w-3/4 bg-cream-200 rounded" />
        <div className="h-5 w-16 bg-cream-200 rounded mt-3" />
      </div>
    </div>
  )
}

/**
 * Responsive product grid — handles loading, empty, and populated states.
 */
export default function ProductGrid({ products, loading, error, onSelect, onReset }) {
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <div>
          <p className="font-medium text-ink">{error}</p>
          <p className="text-sm text-ink-muted mt-1">Check your connection and try again.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center text-2xl">
          🔍
        </div>
        <div>
          <p className="font-serif text-xl text-ink">No products found</p>
          <p className="text-sm text-ink-muted mt-1">Try adjusting your filters or search term.</p>
        </div>
        <button
          onClick={onReset}
          className="px-5 py-2 rounded-full bg-ink text-cream-50 text-sm hover:bg-ink-light transition-colors"
        >
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onSelect={onSelect} />
      ))}
    </div>
  )
}
