import { Link, NavLink } from 'react-router-dom'
import useCart from '../hooks/useCart'

export default function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span>SM</span>Store
      </Link>
      <div className="nav-links">
        <NavLink to="/" end>Products</NavLink>
        <NavLink to="/cart" className="cart-link">
          Cart <span className="cart-count">{totalItems}</span>
        </NavLink>
      </div>
    </nav>
  )
}
