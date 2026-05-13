import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 50 50" width="42" height="42">
            <circle cx="25" cy="25" r="22" fill="none" stroke="#00c8ff" strokeWidth="2.5"/>
            <circle cx="25" cy="25" r="10" fill="#0057b8"/>
            <circle cx="25" cy="10" r="5" fill="#00c8ff"/>
            <circle cx="38" cy="32" r="5" fill="#00c8ff"/>
            <circle cx="12" cy="32" r="5" fill="#00c8ff"/>
            <line x1="25" y1="15" x2="25" y2="20" stroke="#00c8ff" strokeWidth="2"/>
            <line x1="33" y1="28" x2="29" y2="26" stroke="#00c8ff" strokeWidth="2"/>
            <line x1="17" y1="28" x2="21" y2="26" stroke="#00c8ff" strokeWidth="2"/>
            <text x="19" y="29" fontSize="8" fill="white" fontWeight="bold">Cu</text>
          </svg>
        </div>
        <div className="logo-text">
          <span className="logo-main">Shailja</span>
          <span className="logo-sub">Industries</span>
        </div>
      </Link>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`nav-link ${location.pathname === l.to ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </Link>
        ))}
        <div className="nav-auth">
          <Link to="/login" className="btn-login" onClick={() => setMenuOpen(false)}>Login</Link>
          <Link to="/signup" className="btn-signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
        </div>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span className={menuOpen ? 'open' : ''}></span>
        <span className={menuOpen ? 'open' : ''}></span>
        <span className={menuOpen ? 'open' : ''}></span>
      </button>
    </nav>
  )
}
