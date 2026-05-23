import { useState, useEffect, useCallback } from 'react'
import { useCart } from '../context/CartContext'
import StarRating from './StarRating'
import { formatPrice, formatCategory } from '../utils/formatters'

/**
 * Full-screen product detail modal.
 * Closes on Escape key, backdrop click, or the × button.
 */
export default function ProductModal({ product, onClose }) {
  const { addItem, items, updateQty } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const cartItem  = items.find((i) => i.id === product.id)
  const inCart    = !!cartItem

  // Close on Escape
  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [handleKey])

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addItem({
        id:       product.id,
        title:    product.title,
        price:    product.price,
        image:    product.image,
        category: product.category,
      })
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.title}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 pointer-events-none"
      >
        <div className="bg-cream-50 rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto animate-scale-in">

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-9 h-9 rounded-full bg-cream-100 hover:bg-cream-200 flex items-center justify-center text-ink-light transition-colors"
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="grid md:grid-cols-2">

            {/* Image */}
            <div className="bg-cream-100 rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none flex items-center justify-center p-10 aspect-square md:aspect-auto md:min-h-96">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-72 w-auto object-contain"
              />
            </div>

            {/* Details */}
            <div className="p-7 flex flex-col gap-4">
              {/* Category + badge */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-widest text-ink-muted bg-cream-200 px-2.5 py-0.5 rounded-full">
                  {formatCategory(product.category)}
                </span>
                {product.rating.rate >= 4.5 && (
                  <span className="text-xs font-medium text-terra bg-terra/10 px-2 py-0.5 rounded-full">
                    Top Rated
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="font-serif text-2xl leading-snug text-ink">
                {product.title}
              </h2>

              {/* Rating */}
              <StarRating rate={product.rating.rate} count={product.rating.count} />

              {/* Description */}
              <p className="text-sm text-ink-muted leading-relaxed line-clamp-3">
                {product.description}
              </p>

              {/* Price */}
              <p className="font-mono text-3xl font-semibold text-ink">
                {formatPrice(product.price)}
              </p>

              {/* Divider */}
              <div className="border-t border-cream-200" />

              {/* Qty + Add to cart */}
              <div className="flex items-center gap-3">
                {/* Qty stepper */}
                <div className="flex items-center border border-cream-200 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-ink-light hover:bg-cream-100 transition-colors text-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-sm font-mono font-medium text-ink">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-10 h-10 flex items-center justify-center text-ink-light hover:bg-cream-100 transition-colors text-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Add to cart */}
                <button
                  onClick={handleAdd}
                  className={`flex-1 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                    added
                      ? 'bg-green-600 text-white'
                      : 'bg-ink text-cream-50 hover:bg-ink-light active:scale-95'
                  }`}
                >
                  {added
                    ? `✓ Added ${qty > 1 ? `${qty}x ` : ''}to cart!`
                    : inCart
                    ? 'Add More'
                    : 'Add to Cart'}
                </button>
              </div>

              {/* In cart notice */}
              {inCart && !added && (
                <p className="text-xs text-ink-muted text-center">
                  {cartItem.quantity} already in your cart
                </p>
              )}
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
