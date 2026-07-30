import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { HeartIcon, ArrowRight } from '../components/Icons.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { products } from '../data/products.js'

export default function Wishlist() {
  const { ids } = useWishlist()
  const items = products.filter((p) => ids.includes(p.id))

  return (
    <div className="page-shell">
      <div className="page-header container">
        <div className="breadcrumbs">Home / Wishlist</div>
        <h1>Your wishlist</h1>
        <p className="lede">Saved products stay here for this session — add them to your cart whenever you're ready.</p>
      </div>

      <div className="container section-tight">
        {items.length ? (
          <div className="product-grid">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="empty-state">
            <HeartIcon width={32} height={32} style={{ color: 'var(--guava)', marginBottom: 12 }} />
            <h3>Nothing saved yet</h3>
            <p>Tap the heart icon on any product to save it here.</p>
            <Link to="/shop" className="btn btn-accent" style={{ marginTop: 10 }}>Browse products <ArrowRight /></Link>
          </div>
        )}
      </div>
    </div>
  )
}
