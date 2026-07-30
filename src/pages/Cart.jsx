import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MinusIcon, PlusIcon, TrashIcon, BagIcon, ArrowRight } from '../components/Icons.jsx'
import DoseChip from '../components/DoseChip.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { items, updateQty, removeItem, subtotal, mrpTotal } = useCart()
  const navigate = useNavigate()
  const [promo, setPromo] = useState('')
  const [applied, setApplied] = useState(false)

  const savings = mrpTotal - subtotal
  const shipping = subtotal > 499 || subtotal === 0 ? 0 : 49
  const promoDiscount = applied ? Math.round(subtotal * 0.1) : 0
  const total = subtotal + shipping - promoDiscount

  const handlePromo = (e) => {
    e.preventDefault()
    if (promo.trim().toUpperCase() === 'DOSE10') setApplied(true)
  }

  return (
    <div className="page-shell">
      <div className="page-header container">
        <div className="breadcrumbs">Home / Cart</div>
        <h1>Your cart</h1>
      </div>

      <div className="container section-tight">
        {items.length ? (
          <div className="cart-layout">
            <div>
              {items.map((item) => (
                <div className="cart-item" key={item.key}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-meta">Size: {item.size}</div>
                    <div style={{ marginTop: 8 }}><DoseChip label={`₹${item.price} each`} variant="on-paper" /></div>
                    <div className="qty-stepper" style={{ marginTop: 12, width: 'fit-content' }}>
                      <button onClick={() => updateQty(item.key, item.qty - 1)} aria-label="Decrease quantity"><MinusIcon /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.key, item.qty + 1)} aria-label="Increase quantity"><PlusIcon /></button>
                    </div>
                  </div>
                  <div className="cart-item-actions">
                    <span className="price">₹{item.price * item.qty}</span>
                    <button className="remove-link" onClick={() => removeItem(item.key)}>
                      <TrashIcon width={14} height={14} /> Remove
                    </button>
                  </div>
                </div>
              ))}
              <Link to="/shop" className="btn btn-ghost btn-sm" style={{ marginTop: 20 }}>Continue shopping</Link>
            </div>

            <div className="summary-card">
              <h3 style={{ fontSize: '1.05rem', marginBottom: 18 }}>Order summary</h3>
              <div className="summary-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="summary-row"><span>You save</span><span style={{ color: 'var(--guava)' }}>−₹{savings}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
              {applied && <div className="summary-row"><span>Promo DOSE10</span><span style={{ color: 'var(--guava)' }}>−₹{promoDiscount}</span></div>}

              <form className="promo-row" onSubmit={handlePromo}>
                <input placeholder="Promo code (try DOSE10)" value={promo} onChange={(e) => setPromo(e.target.value)} />
                <button type="submit" className="btn btn-outline btn-sm">Apply</button>
              </form>

              <div className="summary-row total"><span>Total</span><span>₹{total}</span></div>
              <button className="btn btn-accent btn-block" style={{ marginTop: 18 }} onClick={() => navigate('/checkout')}>
                Checkout <ArrowRight />
              </button>
              {shipping > 0 && <p style={{ fontSize: '0.78rem', textAlign: 'center', marginTop: 12, marginBottom: 0 }}>Add ₹{499 - subtotal} more for free shipping</p>}
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <BagIcon width={32} height={32} style={{ color: 'var(--guava)', marginBottom: 12 }} />
            <h3>Your cart is empty</h3>
            <p>Add a product to see it here — your cart lives for this browser session.</p>
            <Link to="/shop" className="btn btn-accent" style={{ marginTop: 10 }}>Start shopping <ArrowRight /></Link>
          </div>
        )}
      </div>
    </div>
  )
}
