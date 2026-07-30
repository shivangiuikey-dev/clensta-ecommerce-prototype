import { useState } from 'react'
import { MailIcon, PhoneIcon, PinIcon } from '../components/Icons.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const { showToast } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    showToast('Message sent — we\u2019ll reply within 24 hours')
  }

  return (
    <div className="page-shell">
      <div className="page-header container">
        <div className="breadcrumbs">Home / Contact</div>
        <h1>Talk to us</h1>
        <p className="lede">Questions on dosage, routines, or an order — our care team replies within a day.</p>
      </div>

      <div className="container section-tight">
        <div className="contact-grid">
          <div>
            <div className="contact-info-item">
              <div className="ic"><MailIcon /></div>
              <div><h4 style={{ fontSize: '0.98rem', marginBottom: 4 }}>Email</h4><p style={{ marginBottom: 0 }}>hello@clensta.com</p></div>
            </div>
            <div className="contact-info-item">
              <div className="ic"><PhoneIcon /></div>
              <div><h4 style={{ fontSize: '0.98rem', marginBottom: 4 }}>Phone</h4><p style={{ marginBottom: 0 }}>+91 98765 43210, Mon–Sat 10am–7pm</p></div>
            </div>
            <div className="contact-info-item">
              <div className="ic"><PinIcon /></div>
              <div><h4 style={{ fontSize: '0.98rem', marginBottom: 4 }}>Studio</h4><p style={{ marginBottom: 0 }}>IIM Udaipur, Rajasthan, India</p></div>
            </div>
          </div>

          <form className="form-card" onSubmit={handleSubmit}>
            {sent ? (
              <div className="text-center" style={{ padding: '20px 0' }}>
                <h3>Thanks — message received</h3>
                <p>We'll get back to you at the email you shared.</p>
                <button className="btn btn-ghost btn-sm" onClick={() => setSent(false)}>Send another message</button>
              </div>
            ) : (
              <>
                <div className="form-grid-2">
                  <div className="form-row"><label>Name</label><input required placeholder="Your name" /></div>
                  <div className="form-row"><label>Email</label><input type="email" required placeholder="you@email.com" /></div>
                </div>
                <div className="form-row"><label>Subject</label><input required placeholder="What's this about?" /></div>
                <div className="form-row"><label>Message</label><textarea required rows="5" placeholder="Tell us more…" /></div>
                <button className="btn btn-accent btn-block" type="submit">Send message</button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
