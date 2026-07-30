import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { SearchIcon, HeartIcon, BagIcon, UserIcon, MenuIcon, CloseIcon } from './Icons.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/ai-skin-analyzer', label: 'AI Skin Analyzer' },
  { to: '/uv-protection', label: 'UV Assistant' },
  { to: '/loyalty', label: 'Rewards' },
  { to: '/refill-reminder', label: 'Refill Reminder' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [progress, setProgress] = useState(0)
  const { count } = useCart()
  const { ids } = useWishlist()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const scrolled = h.scrollTop
      const height = h.scrollHeight - h.clientHeight
      setProgress(height > 0 ? (scrolled / height) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/shop?q=${encodeURIComponent(query)}`)
    setOpen(false)
  }

  return (
    <>
      <div className="nav-progress" style={{ width: `${progress}%` }} />
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="brand">Clensta<span className="dot">.</span></Link>

          <form className="search-bar" onSubmit={handleSearch}>
            <SearchIcon />
            <input
              type="search"
              placeholder="Search serums, SPF, actives…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
          </form>

          <nav className="nav-links">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
              <HeartIcon />
              {ids.length > 0 && <span className="count">{ids.length}</span>}
            </Link>
            <Link to="/cart" className="icon-btn" aria-label="Cart">
              <BagIcon />
              {count > 0 && <span className="count">{count}</span>}
            </Link>
            <Link to="/login" className="icon-btn" aria-label="Account">
              <UserIcon />
            </Link>
            <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${open ? 'open' : ''}`}>
          <form className="search-bar" onSubmit={handleSearch} style={{ maxWidth: 'none', marginBottom: 10 }}>
            <SearchIcon />
            <input
              type="search"
              placeholder="Search products…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link to="/wishlist" onClick={() => setOpen(false)}>Wishlist</Link>
          <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
          <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
        </div>
      </header>
    </>
  )
}
