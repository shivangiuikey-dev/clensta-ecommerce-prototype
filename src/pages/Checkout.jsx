import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckIcon, ArrowRight } from '../components/Icons.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

const steps = ['Shipping', 'Payment', 'Review']

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [payMethod, setPayMethod] = useState('upi')
  const [placed, setPlaced] = useState(false)
  const shipping = subtotal > 499 || subtotal === 0 ? 0 : 49
  const total = subtotal + shipping

  const next = () => setStep((s) => Math.min(2, s + 1))
  const back = () => setStep((s) => Math.max(0, s - 1))

  const placeOrder = (e) => {
    e.preventDefault()
    setPlaced(true)
    clearCart()
    showToast('Order placed — this is a UI-only prototype')
  }

  if (placed) {
    return (
      <div className="page-shell">
        <div className="container section" style={{ textAlign: 'center', maxWidth: 520, margin: '0 auto' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--forest)', color: 'var(--paper)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <CheckIcon width={28} height={28} />
          </div>
          <h1>Order confirmed</h1>
          <p>This checkout is UI-only for the prototype — no payment was processed and no order was actually placed.</p>
          <Link to="/shop" className="btn btn-accent">Continue shopping <ArrowRight /></Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="page-shell">
        <div className="container section" style={{ textAlign: 'center' }}>
          <h1>Your cart is empty</h1>
          <p>Add products to your cart before checking out.</p>
          <Link to="/shop" className="btn btn-accent">Go to shop</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page-shell">
      <div className="page-header container">
        <div className="breadcrumbs">Home / Cart / Checkout</div>
        <h1>Checkout</h1>
        <p className="lede">UI prototype only — no real payment gateway is connected.</p>
      </div>

      <div className="container section-tight">
        <div className="stepper">
          {steps.map((label, i) => (
            <div className={`step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`} key={label}>
              <div className="step-num">{i < step ? <CheckIcon width={14} height={14} /> : i + 1}</div>
              <span className="step-label">{label}</span>
              {i < steps.length - 1 && <div className="step-line" />}
            </div>
          ))}
        </div>

        <div className="checkout-layout">
          <form className="form-card" onSubmit={step === 2 ? placeOrder : (e) => { e.preventDefault(); next() }}>
            {step === 0 && (
              <>
                <h3 style={{ marginBottom: 20 }}>Shipping address</h3>
                <div className="form-grid-2">
                  <div className="form-row"><label>First name</label><input required placeholder="Ananya" /></div>
                  <div className="form-row"><label>Last name</label><input required placeholder="Rao" /></div>
                </div>
                <div className="form-row"><label>Address</label><input required placeholder="Flat, street, area" /></div>
                <div className="form-grid-2">
                  <div className="form-row"><label>City</label><input required placeholder="Udaipur" /></div>
                  <div className="form-row"><label>PIN code</label><input required placeholder="313001" /></div>
                </div>
                <div className="form-grid-2">
                  <div className="form-row"><label>State</label><input required placeholder="Rajasthan" /></div>
                  <div className="form-row"><label>Phone</label><input required placeholder="+91 98765 43210" /></div>
                </div>
                <button className="btn btn-accent" type="submit">Continue to payment <ArrowRight /></button>
              </>
            )}

            {step === 1 && (
              <>
                <h3 style={{ marginBottom: 20 }}>Payment method</h3>
                <label className={`pay-option ${payMethod === 'upi' ? 'active' : ''}`}>
                  <input type="radio" name="pay" checked={payMethod === 'upi'} onChange={() => setPayMethod('upi')} />
                  <div><strong>UPI</strong><div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Pay via any UPI app</div></div>
                </label>
                <label className={`pay-option ${payMethod === 'card' ? 'active' : ''}`}>
                  <input type="radio" name="pay" checked={payMethod === 'card'} onChange={() => setPayMethod('card')} />
                  <div><strong>Credit / Debit card</strong><div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Visa, Mastercard, RuPay</div></div>
                </label>
                <label className={`pay-option ${payMethod === 'cod' ? 'active' : ''}`}>
                  <input type="radio" name="pay" checked={payMethod === 'cod'} onChange={() => setPayMethod('cod')} />
                  <div><strong>Cash on delivery</strong><div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Pay when your order arrives</div></div>
                </label>

                {payMethod === 'card' && (
                  <div style={{ marginTop: 18 }}>
                    <div className="form-row"><label>Card number</label><input placeholder="4242 4242 4242 4242" /></div>
                    <div className="form-grid-2">
                      <div className="form-row"><label>Expiry</label><input placeholder="MM/YY" /></div>
                      <div className="form-row"><label>CVV</label><input placeholder="123" /></div>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <button type="button" className="btn btn-ghost" onClick={back}>Back</button>
                  <button className="btn btn-accent" type="submit">Review order <ArrowRight /></button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 style={{ marginBottom: 20 }}>Review your order</h3>
                {items.map((item) => (
                  <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--line)', fontSize: '0.9rem' }}>
                    <span>{item.name} ({item.size}) × {item.qty}</span>
                    <span>₹{item.price * item.qty}</span>
                  </div>
                ))}
                <p style={{ fontSize: '0.86rem', marginTop: 16 }}>
                  Paying via <strong>{payMethod === 'upi' ? 'UPI' : payMethod === 'card' ? 'Card' : 'Cash on delivery'}</strong>.
                  This is a UI-only prototype — placing the order will not charge you.
                </p>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button type="button" className="btn btn-ghost" onClick={back}>Back</button>
                  <button className="btn btn-accent" type="submit">Place order</button>
                </div>
              </>
            )}
          </form>

          <div className="summary-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 18 }}>Order total</h3>
            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
            <div className="summary-row total"><span>Total</span><span>₹{total}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
