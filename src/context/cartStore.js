import { createContext } from 'react'

export const CartContext = createContext()

export const initialCart = () => {
  try {
    return JSON.parse(localStorage.getItem('product-cart')) || []
  } catch {
    return []
  }
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      if (state.some((item) => item.id === action.product.id)) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...state, { ...action.product, quantity: 1 }]
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id)
    case 'UPDATE_QUANTITY':
      if (action.quantity < 1) return state
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: action.quantity } : item,
      )
    default:
      return state
  }
}
