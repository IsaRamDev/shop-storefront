import { createContext, useContext, useReducer, useMemo } from 'react'

const CartContext = createContext(null)

/**
 * Cart reducer — handles add, remove, update quantity, and clear actions.
 * Each item: { id, title, price, image, category, quantity }
 */
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find((i) => i.id === action.item.id)
      if (existing) {
        return state.map((i) =>
          i.id === action.item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...state, { ...action.item, quantity: 1 }]
    }

    case 'REMOVE_ITEM':
      return state.filter((i) => i.id !== action.id)

    case 'UPDATE_QTY': {
      if (action.qty < 1) return state.filter((i) => i.id !== action.id)
      return state.map((i) =>
        i.id === action.id ? { ...i, quantity: action.qty } : i
      )
    }

    case 'CLEAR':
      return []

    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [])

  const addItem    = (item) => dispatch({ type: 'ADD_ITEM', item })
  const removeItem = (id)   => dispatch({ type: 'REMOVE_ITEM', id })
  const updateQty  = (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty })
  const clearCart  = ()    => dispatch({ type: 'CLEAR' })

  const totals = useMemo(() => ({
    count:    items.reduce((s, i) => s + i.quantity, 0),
    subtotal: items.reduce((s, i) => s + i.price * i.quantity, 0),
  }), [items])

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, totals }}>
      {children}
    </CartContext.Provider>
  )
}

/** @returns {ReturnType<typeof CartProvider>['props']['value']} */
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
