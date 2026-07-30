import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { products, categories } from '../data/products.js'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
]

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'
  const query = searchParams.get('q') || ''

  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(700)
  const [onlyBestsellers, setOnlyBestsellers] = useState(false)

  const setCategory = (id) => {
    const next = new URLSearchParams(searchParams)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setSearchParams(next)
  }

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice)
    if (activeCategory !== 'all') list = list.filter((p) => p.category === activeCategory)
    if (query) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.active.toLowerCase().includes(q) || p.category.includes(q)
      )
    }
    if (onlyBestsellers) list = list.filter((p) => p.tags.includes('Bestseller'))

    switch (sort) {
      case 'price-asc': return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price)
      case 'rating': return [...list].sort((a, b) => b.rating - a.rating)
      default: return list
    }
  }, [activeCategory, query, sort, maxPrice, onlyBestsellers])

  return (
    <div className="page-shell">
      <div className="page-header container">
        <div className="breadcrumbs">Home / Shop</div>
        <h1>{query ? `Results for “${query}”` : 'Shop all products'}</h1>
        <p className="lede">
          Every product on this shelf carries its dose on the label — filter by concern,
          budget or active ingredient to find your match.
        </p>
      </div>

      <div className="container section-tight">
        <div className="shop-layout">
          <aside className="filter-panel">
            <h3>Filters</h3>

            <div className="filter-group">
              <h4>Category</h4>
              <label className="filter-option">
                <input type="radio" name="cat" checked={activeCategory === 'all'} onChange={() => setCategory('all')} />
                All products
              </label>
              {categories.map((c) => (
                <label className="filter-option" key={c.id}>
                  <input type="radio" name="cat" checked={activeCategory === c.id} onChange={() => setCategory(c.id)} />
                  {c.name}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Price</h4>
              <div className="range-row">
                <input
                  type="range"
                  min="150"
                  max="700"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>≤ ₹{maxPrice}</span>
              </div>
            </div>

            <div className="filter-group">
              <h4>Other</h4>
              <label className="filter-option">
                <input type="checkbox" checked={onlyBestsellers} onChange={(e) => setOnlyBestsellers(e.target.checked)} />
                Bestsellers only
              </label>
            </div>

            <button className="btn btn-ghost btn-sm btn-block" onClick={() => { setMaxPrice(700); setOnlyBestsellers(false); setCategory('all') }}>
              Reset filters
            </button>
          </aside>

          <div>
            <div className="shop-toolbar">
              <span className="result-count">{filtered.length} products</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
                {sortOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>

            {filtered.length ? (
              <div className="product-grid">
                {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="empty-state">
                <h3>No products match those filters</h3>
                <p>Try widening your price range or clearing the category filter.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
