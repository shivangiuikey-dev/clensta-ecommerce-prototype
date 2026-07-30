import { Link } from 'react-router-dom'
import { InstaIcon, FbIcon, TwIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" style={{ color: 'var(--paper)' }}>Clensta<span className="dot">.</span></Link>
            <p>Dose-formulated skin and hygiene science, titrated for real Indian conditions — heat, humidity and pollution included.</p>
            <div className="footer-socials" style={{ marginTop: 18 }}>
              <a href="#" aria-label="Instagram"><InstaIcon /></a>
              <a href="#" aria-label="Facebook"><FbIcon /></a>
              <a href="#" aria-label="Twitter"><TwIcon /></a>
            </div>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link to="/shop?category=face">Face Care</Link></li>
              <li><Link to="/shop?category=sun">Sun Protection</Link></li>
              <li><Link to="/shop?category=body">Body Care</Link></li>
              <li><Link to="/shop?category=hygiene">Hygiene</Link></li>
              <li><Link to="/shop?category=hair">Hair Care</Link></li>
            </ul>
          </div>
          <div>
            <h4>Tools</h4>
            <ul>
              <li><Link to="/ai-skin-analyzer">AI Skin Analyzer</Link></li>
              <li><Link to="/uv-protection">UV Assistant</Link></li>
              <li><Link to="/refill-reminder">Refill Reminder</Link></li>
              <li><Link to="/loyalty">Loyalty Rewards</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li>hello@clensta.com</li>
              <li>+91 98765 43210</li>
              <li>Udaipur, Rajasthan, IN</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Clensta. Student prototype — IIM Udaipur PM project. Not for commercial use.</span>
          <span>Made for a live product management case study.</span>
        </div>
      </div>
    </footer>
  )
}
