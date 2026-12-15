import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'
import ProductImage from '../components/ProductImage'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalItems } = useCart()
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your cart is empty</h1>
        <p>Add a few products to get started.</p>
        <Link to="/" className="primary-button">Browse Products</Link>
      </div>
    )
  }

  return (
    <section className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <ProductImage src={item.thumbnail} alt={item.title} />
              <div className="cart-item-info">
                <h2>{item.title}</h2>
                <strong>${item.price}</strong>
              </div>
              <div className="quantity-controls">
                <button
                  type="button"
                  aria-label={`Decrease ${item.title} quantity`}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  aria-label={`Increase ${item.title} quantity`}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="remove-button"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order Summary</h2>
          <div><span>Items ({totalItems})</span><strong>${total.toFixed(2)}</strong></div>
          <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
        </aside>
      </div>
    </section>
  )
}
