import { Link } from 'react-router-dom'
import DoseChip from './DoseChip.jsx'
import StarRating from './StarRating.jsx'
import { HeartIcon } from './Icons.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function ProductCard({ product }) {
  const { isWishlisted, toggle } = useWishlist()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const wished = isWishlisted(product.id)
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)

  const handleAdd = (e) => {
    e.preventDefault()
    addItem(product, product.sizes[0], 1)
    showToast(`Added ${product.name} to cart`)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggle(product.id)
    showToast(wished ? 'Removed from wishlist' : 'Saved to wishlist')
  }

  return (
    <div className="product-card fade-up">
      <Link to={`/product/${product.slug}`}>
        <div className="product-media">
          <div className="product-badges">
            {product.tags.map((t) => (
              <span key={t} className={`badge ${t === 'New' ? 'new' : ''}`}>{t}</span>
            ))}
            {discount > 0 && <span className="badge sale">{discount}% off</span>}
          </div>
          <button
            type="button"
            className={`wishlist-toggle ${wished ? 'active' : ''}`}
            onClick={handleWishlist}
            aria-label="Toggle wishlist"
          >
            <HeartIcon filled={wished} />
          </button>
          <img src={product.image} alt={product.name} loading="lazy" />
          <div className="product-dose">
            <DoseChip label={`${product.active} ${product.dose}`} />
          </div>
        </div>
      </Link>
      <div className="product-body">
        <span className="product-cat">{product.category}</span>
        <Link to={`/product/${product.slug}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <div className="product-rating">
          <StarRating rating={product.rating} />
          <span>{product.rating} ({product.reviews})</span>
        </div>
        <div className="product-price-row">
          <span className="price">₹{product.price}</span>
          <span className="mrp">₹{product.mrp}</span>
          {discount > 0 && <span className="discount">{discount}% off</span>}
        </div>
        <button type="button" className="btn btn-primary btn-block btn-sm" onClick={handleAdd}>
          Add to cart
        </button>
      </div>
    </div>
  )
}
