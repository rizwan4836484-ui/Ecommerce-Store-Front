import { useEffect, useMemo, useState } from 'react'
import useDebounce from '../hooks/useDebounce'
import ProductCard from '../components/ProductCard'

export default function ProductListPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const debouncedSearch = useDebounce(search, 500)

  useEffect(() => {
    let ignore = false

    async function loadProducts() {
      setLoading(true)
      setError('')
      try {
        const [productResponse, categoryResponse] = await Promise.all([
          fetch('https://dummyjson.com/products?limit=0'),
          fetch('https://dummyjson.com/products/categories'),
        ])
        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error('Could not load products')
        }
        const productData = await productResponse.json()
        const categoryData = await categoryResponse.json()
        if (!ignore) {
          setProducts(productData.products)
          setCategories(categoryData)
        }
      } catch (requestError) {
        if (!ignore) setError(requestError.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadProducts()
    return () => { ignore = true }
  }, [])

  const filteredProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [products, debouncedSearch, category])

  return (
    <section>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Curated marketplace</span>
          <h1>Explore Products</h1>
        </div>
      </div>

      <div className="filters">
        <label className="search-field">
          <span>Search</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
          />
        </label>
        <label className="category-field">
          <span>Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item.slug || item} value={item.slug || item}>
                {(item.name || item).replaceAll('-', ' ').replace(/^\w/, (letter) => letter.toUpperCase())}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading && <div className="status-box">Loading products...</div>}
      {error && <div className="status-box error" role="alert">{error}</div>}
      {!loading && !error && filteredProducts.length === 0 && (
        <div className="status-box">No products match your search.</div>
      )}
      {!loading && !error && (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
