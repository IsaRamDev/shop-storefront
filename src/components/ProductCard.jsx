import { useState } from 'react'
import { useCart } from '../context/CartContext'
import StarRating from './StarRating'
import { formatPrice, formatCategory } from '../utils/formatters'

/**
 * Product card — shows image, title, rating, price.
 * Hovering reveals a quick-add button; clicking opens the detail modal.
 */
export default function ProductCard({ product, onSelect }) {
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)
  const inCart = items.some((i) => i.id === product.id)

  const handleAdd = (e) => {
    e.stopPropagation()
    addItem({
      id:       product.id,
      title:    product.title,
      price:    product.price,
      image:    product.image,
      category: product.category,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article
      onClick={() => onSelect(product)}
      className="group relative bg-white border border-cream-200 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 animate-slide-up flex flex-col"
    >
      {/* Image container */}
      <div className="relative bg-cream-50 aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-cream-100/90 backdrop-blur-sm text-ink-muted text-[9px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full border border-cream-200">
          {formatCategory(product.category)}
        </span>

        {/* Quick add overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
          <button
            onClick={handleAdd}
            className={`w-full py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
              added
                ? 'bg-green-600 text-white'
                : inCart
                ? 'bg-terra text-white hover:bg-terra-dark'
                : 'bg-ink text-cream-50 hover:bg-ink-light'
            }`}
          >
            {added ? '✓ Added!' : inCart ? 'Add Another' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <StarRating rate={product.rating.rate} count={product.rating.count} small />

        <h2 className="text-sm font-medium text-ink leading-snug line-clamp-2 flex-1">
          {product.title}
        </h2>

        <p className="text-base font-semibold text-ink font-mono mt-auto">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  )
}
