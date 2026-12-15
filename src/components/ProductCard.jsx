import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'
import ProductImage from './ProductImage'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <ProductImage src={product.thumbnail} alt={product.title} />
      </Link>
      <div className="product-card-body">
        <span className="category">{product.category}</span>
        <h2>
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h2>
        <div className="rating">★ {product.rating}</div>
        <div className="card-footer">
          <strong>${product.price}</strong>
          <button type="button" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
