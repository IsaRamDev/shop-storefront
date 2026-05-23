import { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/formatters'

/**
 * Slide-in cart drawer from the right.
 * Handles keyboard dismiss and body scroll lock.
 */
export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, updateQty, clearCart, totals } = useCart()

  useEffect(() => {
    if (!open) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const shipping = totals.subtotal > 75 ? 0 : 9.99
  const total    = totals.subtotal + shipping

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-cream-50 shadow-2xl flex flex-col animate-slide-in-r"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-cream-200">
          <div>
            <h2 className="font-serif text-xl text-ink">Your Cart</h2>
            <p className="text-xs text-ink-muted mt-0.5 font-mono">{totals.count} item{totals.count !== 1 ? 's' : ''}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-cream-100 hover:bg-cream-200 flex items-center justify-center text-ink-light transition-colors"
            aria-label="Close cart"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center text-2xl">
                🛍️
              </div>
              <div>
                <p className="font-serif text-lg text-ink">Your cart is empty</p>
                <p className="text-sm text-ink-muted mt-1">Add some products to get started.</p>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-ink text-cream-50 text-sm hover:bg-ink-light transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onQty={(qty) => updateQty(item.id, qty)}
                  onRemove={() => removeItem(item.id)}
                />
              ))}

              <button
                onClick={clearCart}
                className="text-xs text-ink-muted hover:text-terra underline underline-offset-2 transition-colors w-full text-center mt-2"
              >
                Clear all items
              </button>
            </>
          )}
        </div>

        {/* Summary + checkout */}
        {items.length > 0 && (
          <div className="border-t border-cream-200 px-6 py-5 space-y-3">
            {/* Free shipping bar */}
            {shipping > 0 && (
              <div className="bg-cream-100 rounded-xl p-3">
                <div className="flex justify-between text-xs text-ink-muted mb-1.5">
                  <span>Add {formatPrice(75 - totals.subtotal)} for free shipping</span>
                  <span>{Math.min(100, (totals.subtotal / 75) * 100).toFixed(0)}%</span>
                </div>
                <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-terra rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (totals.subtotal / 75) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Line items */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span className="font-mono">{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Shipping</span>
                <span className={`font-mono ${shipping === 0 ? 'text-green-600 font-medium' : ''}`}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-ink font-semibold text-base pt-1 border-t border-cream-200">
                <span>Total</span>
                <span className="font-mono">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Checkout button */}
            <button className="w-full py-3.5 rounded-xl bg-ink text-cream-50 font-medium hover:bg-ink-light active:scale-95 transition-all text-sm">
              Checkout — {formatPrice(total)}
            </button>

            <p className="text-[10px] text-ink-faint text-center">
              Demo store — no real payments processed
            </p>
          </div>
        )}
      </aside>
    </>
  )
}

/**
 * Single cart line item with quantity stepper and remove button.
 */
function CartItem({ item, onQty, onRemove }) {
  return (
    <div className="flex gap-3 bg-white rounded-xl p-3 border border-cream-200">
      <div className="w-16 h-16 bg-cream-50 rounded-lg flex items-center justify-center flex-shrink-0">
        <img src={item.image} alt={item.title} className="w-12 h-12 object-contain" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-ink leading-snug line-clamp-2 mb-1">{item.title}</p>
        <p className="text-xs font-mono font-semibold text-ink">{formatPrice(item.price)}</p>

        <div className="flex items-center justify-between mt-2">
          {/* Qty stepper */}
          <div className="flex items-center border border-cream-200 rounded-lg overflow-hidden">
            <button
              onClick={() => onQty(item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-ink-light hover:bg-cream-100 transition-colors text-sm"
            >
              −
            </button>
            <span className="w-7 text-center text-xs font-mono text-ink">{item.quantity}</span>
            <button
              onClick={() => onQty(item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-ink-light hover:bg-cream-100 transition-colors text-sm"
            >
              +
            </button>
          </div>

          {/* Line total + remove */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-ink-muted">{formatPrice(item.price * item.quantity)}</span>
            <button
              onClick={onRemove}
              className="text-ink-faint hover:text-terra transition-colors"
              aria-label={`Remove ${item.title}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6M14 11v6" />
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
