import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)
const CART_KEY = 'comuniapp_cart'
const CHECKOUT_KEY = 'comuniapp_checkout'

const initialCheckout = {
  shipping: {
    line1: '',
    city: 'Bogotá',
    department: 'Cundinamarca',
    postalCode: '',
    phone: '',
    instructions: '',
  },
  paymentMethod: 'pse',
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]')
  } catch {
    return []
  }
}

function loadCheckout() {
  try {
    return { ...initialCheckout, ...JSON.parse(localStorage.getItem(CHECKOUT_KEY) || '{}') }
  } catch {
    return initialCheckout
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.items.find((i) => i.bookId === action.item.bookId)
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.bookId === action.item.bookId
              ? { ...i, quantity: i.quantity + (action.item.quantity || 1) }
              : i,
          ),
        }
      }
      return { ...state, items: [...state.items, { ...action.item, quantity: action.item.quantity || 1 }] }
    }
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items
          .map((i) =>
            i.bookId === action.bookId ? { ...i, quantity: action.quantity } : i,
          )
          .filter((i) => i.quantity > 0),
      }
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.bookId !== action.bookId) }
    case 'CLEAR':
      return { ...state, items: [] }
    case 'SET_SHIPPING':
      return { ...state, checkout: { ...state.checkout, shipping: { ...state.checkout.shipping, ...action.shipping } } }
    case 'SET_PAYMENT':
      return { ...state, checkout: { ...state.checkout, paymentMethod: action.paymentMethod } }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, null, () => ({
    items: loadCart(),
    checkout: loadCheckout(),
  }))

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(state.items))
  }, [state.items])

  useEffect(() => {
    localStorage.setItem(CHECKOUT_KEY, JSON.stringify(state.checkout))
  }, [state.checkout])

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const shippingCost = itemCount > 0 ? 8000 : 0
  const total = subtotal + shippingCost

  const value = useMemo(
    () => ({
      items: state.items,
      checkout: state.checkout,
      itemCount,
      subtotal,
      shippingCost,
      total,
      addItem: (item) => dispatch({ type: 'ADD', item }),
      updateQty: (bookId, quantity) => dispatch({ type: 'UPDATE_QTY', bookId, quantity }),
      removeItem: (bookId) => dispatch({ type: 'REMOVE', bookId }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
      setShipping: (shipping) => dispatch({ type: 'SET_SHIPPING', shipping }),
      setPayment: (paymentMethod) => dispatch({ type: 'SET_PAYMENT', paymentMethod }),
    }),
    [state, itemCount, subtotal, shippingCost, total],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider')
  return ctx
}
