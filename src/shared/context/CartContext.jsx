import { createContext, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const qty = state.items[action.id]?.qty || 0
      return { ...state, items: { ...state.items, [action.id]: { id: action.id, qty: qty + (action.qty || 1) } } }
    }
    case 'remove': {
      const { [action.id]: _, ...rest } = state.items
      return { ...state, items: rest }
    }
    case 'setQty': {
      const next = Math.max(0, action.qty)
      if (next === 0) {
        const { [action.id]: _, ...rest } = state.items
        return { ...state, items: rest }
      }
      return { ...state, items: { ...state.items, [action.id]: { id: action.id, qty: next } } }
    }
    case 'clear':
      return { items: {} }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: {} })

  const value = useMemo(() => {
    const itemsArray = Object.values(state.items)
    const count = itemsArray.reduce((n, it) => n + it.qty, 0)
    return { state, dispatch, count }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
