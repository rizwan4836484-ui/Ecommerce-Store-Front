import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useCart from '../hooks/useCart'
import ProductImage from '../components/ProductImage'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadProduct() {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`)
        if (!response.ok) throw new Error('Product not found')
        const data = await response.json()
        if (!ignore) setProduct(data)
      } catch (requestError) {
        if (!ignore) setError(requestError.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadProduct()
    return () => { ignore = true }
  }, [id])

  if (loading) return <div className="status-box">Loading product...</div>
  if (error) return <div className="status-box error" role="alert">{error}</div>

  return (
    <section className="detail-page">
      <Link to="/" className="back-link">← Back to products</Link>
      <div className="detail-card">
        <div className="detail-image">
          <ProductImage src={product.thumbnail} alt={product.title} />
        </div>
        <div className="detail-info">
          <span className="category">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-meta">
            <span>★ {product.rating}</span>
            <span>{product.stock} in stock</span>
          </div>
          <p>{product.description}</p>
          <strong className="detail-price">${product.price}</strong>
          <button type="button" className="primary-button" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  )
}
