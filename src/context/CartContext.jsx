import { useEffect, useReducer } from 'react'
import { CartContext, cartReducer, initialCart } from './cartStore'

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], initialCart)

  useEffect(() => {
    localStorage.setItem('product-cart', JSON.stringify(cart))
  }, [cart])

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0)

  const addToCart = (product) => dispatch({ type: 'ADD', product })
  const removeFromCart = (id) => dispatch({ type: 'REMOVE', id })
  const updateQuantity = (id, quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', id, quantity })

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, totalItems }}
    >
      {children}
    </CartContext.Provider>
  )
}
