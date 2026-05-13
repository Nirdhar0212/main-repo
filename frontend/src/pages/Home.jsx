import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductCarousel from '../components/ProductCarousel'
import './Home.css'

function MoleculeCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      dx: (Math.random() - 0.5) * 0.8,
      dy: (Math.random() - 0.5) * 0.8,
      color: Math.random() > 0.5 ? '#00c8ff' : '#0057b8',
      opacity: Math.random() * 0.6 + 0.2,
    }))
    let raf
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.dx; p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.opacity
        ctx.fill()
      })
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = '#00c8ff'
            ctx.globalAlpha = (1 - dist / 100) * 0.3
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        })
      })
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={canvasRef} className="molecule-canvas" />
}

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '200+', label: 'Clients Served' },
  { value: '99.5%', label: 'Purity Grade' },
  { value: '10+', label: 'States Covered' },
]

const features = [
  {
    icon: '🌾',
    title: 'Agriculture Grade',
    desc: 'Copper Sulphate Pentahydrate for fungicide, soil treatment & crop protection.',
  },
  {
    icon: '🏭',
    title: 'Industrial Grade',
    desc: 'Used in electroplating, textile dyeing & chemical manufacturing.',
  },
  {
    icon: '⚗️',
    title: 'Ferrous Sulphate',
    desc: 'High-purity FeSO₄ for water treatment, fertilizers & iron supplements.',
  },
  {
    icon: '🔬',
    title: 'Zinc Sulphate',
    desc: 'ZnSO₄ for agriculture micronutrient, rayon manufacturing & pharma use.',
  },
]

const whyUs = [
  { icon: '✅', text: 'GST Verified Manufacturer' },
  { icon: '🏭', text: 'In-house Production Facility' },
  { icon: '📦', text: 'Bulk & Retail Supply Available' },
  { icon: '🚚', text: 'Pan-India Delivery' },
  { icon: '🧪', text: 'Quality Tested Every Batch' },
  { icon: '💬', text: 'Dedicated Customer Support' },
]

export default function Home() {
  return (
    <div className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <MoleculeCanvas />
        <div className="hero-content animate-fadeUp">
          <div className="hero-badge">🏭 Verified Manufacturer · Kalol, Gandhinagar, Gujarat</div>
          <h1>
            Shailja<br />
            <span className="gradient-text">Industries</span>
          </h1>
          <p className="hero-desc">
            Leading manufacturer & supplier of Copper Sulphate, Ferrous Sulphate
            and Zinc Sulphate. Trusted by 200+ clients across India since 2010.
            Based in Kalol, Gandhinagar District, Gujarat.
          </p>
          <div className="hero-btns">
            <Link to="/products" className="btn-primary">View Products</Link>
            <Link to="/contact" className="btn-outline">Get a Quote</Link>
          </div>
          <div className="hero-trust">
            <span>📞 +91-9979634132</span>
            <span>📍 Kalol, Gandhinagar, Gujarat</span>
            <span>🏷️ GST: 09AADFS5434R1ZX</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="crystal-container">
            <div className="crystal crystal-1">
              <svg viewBox="0 0 120 120" width="120" height="120">
                <polygon points="60,5 110,35 110,85 60,115 10,85 10,35" fill="rgba(0,87,184,0.15)" stroke="#00c8ff" strokeWidth="1.5"/>
                <polygon points="60,20 95,40 95,80 60,100 25,80 25,40" fill="rgba(0,87,184,0.2)" stroke="#4da6ff" strokeWidth="1"/>
                <polygon points="60,35 80,47 80,73 60,85 40,73 40,47" fill="rgba(0,200,255,0.3)" stroke="#00c8ff" strokeWidth="1"/>
                <text x="42" y="68" fontSize="16" fill="#00c8ff" fontWeight="bold">CuSO₄</text>
              </svg>
            </div>
            <div className="crystal crystal-2">
              <svg viewBox="0 0 80 80" width="80" height="80">
                <polygon points="40,5 70,25 70,55 40,75 10,55 10,25" fill="rgba(0,200,255,0.2)" stroke="#4da6ff" strokeWidth="1.5"/>
                <text x="26" y="46" fontSize="11" fill="#4da6ff" fontWeight="bold">Cu²⁺</text>
              </svg>
            </div>
            <div className="crystal crystal-3">
              <svg viewBox="0 0 60 60" width="60" height="60">
                <polygon points="30,3 55,18 55,42 30,57 5,42 5,18" fill="rgba(0,87,184,0.25)" stroke="#0057b8" strokeWidth="1.5"/>
                <text x="16" y="36" fontSize="10" fill="#4da6ff" fontWeight="bold">SO₄²⁻</text>
              </svg>
            </div>
            <div className="orbit-ring"></div>
            <div className="orbit-ring ring-2"></div>
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`bubble bubble-${i + 1}`}></div>
            ))}
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-dot"></div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-bar">
        {stats.map((s, i) => (
          <div key={i} className="stat-item" style={{ animationDelay: `${i * 0.15}s` }}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── Product Carousel ── */}
      <ProductCarousel />

      {/* ── Products Highlight ── */}
      <section className="section features-section">
        <p className="section-subtitle">What We Manufacture</p>
        <h2 className="section-title">Our <span>Product Range</span></h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── About Teaser ── */}
      <section className="section about-teaser">
        <div className="about-teaser-img">
          <div className="img-blob">
            <svg viewBox="0 0 400 400" width="100%" height="100%">
              <defs>
                <radialGradient id="bg1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0057b8" stopOpacity="0.9"/>
                  <stop offset="100%" stopColor="#001a4d" stopOpacity="0.95"/>
                </radialGradient>
              </defs>
              <ellipse cx="200" cy="200" rx="180" ry="170" fill="url(#bg1)"/>
              <circle cx="200" cy="200" r="40" fill="#b87333" opacity="0.9"/>
              <text x="178" y="208" fontSize="22" fill="white" fontWeight="bold">Cu</text>
              <ellipse cx="200" cy="200" rx="80" ry="30" fill="none" stroke="#00c8ff" strokeWidth="1.5" opacity="0.6" transform="rotate(-30 200 200)"/>
              <ellipse cx="200" cy="200" rx="80" ry="30" fill="none" stroke="#4da6ff" strokeWidth="1.5" opacity="0.6" transform="rotate(30 200 200)"/>
              <ellipse cx="200" cy="200" rx="80" ry="30" fill="none" stroke="#00c8ff" strokeWidth="1.5" opacity="0.6" transform="rotate(90 200 200)"/>
              <circle cx="280" cy="200" r="7" fill="#00c8ff"/>
              <circle cx="120" cy="200" r="7" fill="#00c8ff"/>
              <circle cx="200" cy="280" r="7" fill="#4da6ff"/>
              <circle cx="310" cy="120" r="22" fill="#ffcc00" opacity="0.85"/>
              <text x="300" y="127" fontSize="13" fill="#333" fontWeight="bold">SO₄</text>
              <line x1="240" y1="170" x2="295" y2="135" stroke="#ffcc00" strokeWidth="2" strokeDasharray="4"/>
              <circle cx="90" cy="130" r="16" fill="#00c8ff" opacity="0.7"/>
              <text x="82" y="135" fontSize="10" fill="white" fontWeight="bold">H₂O</text>
              <circle cx="320" cy="290" r="16" fill="#00c8ff" opacity="0.7"/>
              <text x="312" y="295" fontSize="10" fill="white" fontWeight="bold">H₂O</text>
            </svg>
          </div>
        </div>
        <div className="about-teaser-text animate-slideRight">
          <p className="section-subtitle" style={{ textAlign: 'left' }}>Who We Are</p>
          <h2 className="section-title" style={{ textAlign: 'left' }}>
            Shailja <span>Industries</span>
          </h2>
          <p>
            Established in 2010, Shailja Industries is a trusted manufacturer and supplier
            of industrial chemicals based in Kalol, Gandhinagar District, Gujarat. We specialize in
            Copper Sulphate (Monohydrate, Pentahydrate & Anhydrous), Ferrous Sulphate,
            and Zinc Sulphate — serving agriculture, textile, electroplating and water
            treatment industries across India.
          </p>
          <ul className="check-list">
            <li>✅ GST Verified: 09AADFS5434R1ZX</li>
            <li>✅ Established 2010 · 15+ Years Experience</li>
            <li>✅ Bulk & Retail Supply Available</li>
            <li>✅ Pan-India Delivery</li>
          </ul>
          <Link to="/about" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
            Learn More
          </Link>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section why-section">
        <p className="section-subtitle">Why Clients Trust Us</p>
        <h2 className="section-title">Why Choose <span>Shailja Industries</span></h2>
        <div className="why-grid">
          {whyUs.map((w, i) => (
            <div key={i} className="why-card" style={{ animationDelay: `${i * 0.08}s` }}>
              <span className="why-icon">{w.icon}</span>
              <span>{w.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Order?</h2>
          <p>Get premium chemicals delivered across India. Call us or send an enquiry.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">Send Enquiry</Link>
            <a href="tel:+919979634132" className="btn-outline" style={{ color: 'white', textDecoration: 'none', padding: '0.8rem 2rem', borderRadius: '30px', border: '2px solid rgba(255,255,255,0.5)', fontWeight: '700' }}>
              📞 Call Now
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-main">Shailja</span>
              <span className="logo-sub">Industries</span>
            </div>
            <p>Manufacturer & Supplier of Industrial Chemicals<br/>Kalol, Gandhinagar District, Gujarat — Since 2010</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Products</h4>
            <span>Copper Sulphate Pentahydrate</span>
            <span>Copper Sulphate Monohydrate</span>
            <span>Anhydrous Copper Sulphate</span>
            <span>Ferrous Sulphate</span>
            <span>Zinc Sulphate</span>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <span>📍 Kalol, Gandhinagar District,<br/>Gujarat, India</span>
            <span>📞 +91-9979634132</span>
            <span>📧 samdaninirdhar@gmail.com</span>
            <span>🏷️ GST: 09AADFS5434R1ZX</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Shailja Industries. All rights reserved. | Kalol, Gandhinagar, Gujarat</p>
        </div>
      </footer>
    </div>
  )
}
