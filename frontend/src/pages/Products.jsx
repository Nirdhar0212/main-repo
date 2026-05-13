import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Products.css'

const products = [
  {
    id: 1,
    name: 'Copper Sulphate Pentahydrate',
    formula: 'CuSO₄·5H₂O',
    purity: '98%',
    color: '#0057b8',
    use: 'Fungicide, soil treatment, livestock feed supplement, electroplating',
    desc: 'Blue crystalline solid — the most widely used form of copper sulphate. Ideal for agriculture and industrial applications.',
    icon: '💎',
    minOrder: '25 Kg',
    packaging: '25 Kg / 50 Kg HDPE Bags',
    form: 'Crystals / Powder',
  },
  {
    id: 2,
    name: 'Copper Sulphate Monohydrate',
    formula: 'CuSO₄·H₂O',
    purity: '97%',
    color: '#1565c0',
    use: 'Animal feed additive, poultry nutrition, soil micronutrient',
    desc: 'Light blue powder with lower water content. Preferred for feed-grade applications and concentrated formulations.',
    icon: '🌾',
    minOrder: '25 Kg',
    packaging: '25 Kg / 50 Kg HDPE Bags',
    form: 'Fine Powder',
  },
  {
    id: 3,
    name: 'Anhydrous Copper Sulphate',
    formula: 'CuSO₄',
    purity: '99%',
    color: '#00838f',
    use: 'Desiccant, moisture indicator, organic synthesis, lab reagent',
    desc: 'White/grey powder that turns blue on absorbing moisture. Used as a moisture detection agent and in chemical synthesis.',
    icon: '⚗️',
    minOrder: '10 Kg',
    packaging: '10 Kg / 25 Kg Sealed Bags',
    form: 'Powder',
  },
  {
    id: 4,
    name: 'Ferrous Sulphate',
    formula: 'FeSO₄·7H₂O',
    purity: '98%',
    color: '#2e7d32',
    use: 'Water treatment, iron fertilizer, cement colouring, ink manufacturing',
    desc: 'Green crystalline solid widely used in water purification, as a soil amendment and in the production of iron compounds.',
    icon: '🟢',
    minOrder: '50 Kg',
    packaging: '50 Kg HDPE Bags',
    form: 'Crystals',
  },
  {
    id: 5,
    name: 'Zinc Sulphate Monohydrate',
    formula: 'ZnSO₄·H₂O',
    purity: '33% Zn',
    color: '#f57f17',
    use: 'Agriculture micronutrient, rayon manufacturing, animal feed, pharma',
    desc: 'White granular powder — the most concentrated zinc fertilizer. Corrects zinc deficiency in crops and soil.',
    icon: '🌱',
    minOrder: '25 Kg',
    packaging: '25 Kg / 50 Kg HDPE Bags',
    form: 'Granules / Powder',
  },
  {
    id: 6,
    name: 'Zinc Sulphate Heptahydrate',
    formula: 'ZnSO₄·7H₂O',
    purity: '21% Zn',
    color: '#e65100',
    use: 'Foliar spray, soil application, electroplating, textile',
    desc: 'Colourless crystalline solid soluble in water. Widely used for foliar application in paddy, wheat and vegetable crops.',
    icon: '🌿',
    minOrder: '25 Kg',
    packaging: '25 Kg / 50 Kg HDPE Bags',
    form: 'Crystals',
  },
]

const categories = ['All', 'Copper Sulphate', 'Ferrous Sulphate', 'Zinc Sulphate']

const categoryMap = {
  'Copper Sulphate': [1, 2, 3],
  'Ferrous Sulphate': [4],
  'Zinc Sulphate': [5, 6],
}

export default function Products() {
  const [hovered, setHovered] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => categoryMap[activeCategory]?.includes(p.id))

  return (
    <div className="products-page">
      <div className="products-hero">
        <div className="products-hero-bg"></div>
        <h1 className="animate-fadeUp">Our <span>Products</span></h1>
        <p className="animate-fadeUp">Premium industrial chemicals — manufactured in Moradabad, UP</p>
      </div>

      <section className="section">
        {/* Category Filter */}
        <div className="category-filter">
          {categories.map(c => (
            <button
              key={c}
              className={`filter-btn ${activeCategory === c ? 'active' : ''}`}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className={`product-card ${hovered === p.id ? 'hovered' : ''}`}
              style={{ animationDelay: `${i * 0.1}s`, '--accent': p.color }}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="product-icon-wrap">
                <span className="product-icon">{p.icon}</span>
                <div className="product-glow" style={{ background: p.color }}></div>
              </div>
              <div className="product-badge" style={{ background: p.color }}>
                Purity: {p.purity}
              </div>
              <h3>{p.name}</h3>
              <div className="product-formula">{p.formula}</div>
              <p className="product-desc">{p.desc}</p>

              <div className="product-specs">
                <div className="spec-row"><span>Form</span><strong>{p.form}</strong></div>
                <div className="spec-row"><span>Min. Order</span><strong>{p.minOrder}</strong></div>
                <div className="spec-row"><span>Packaging</span><strong>{p.packaging}</strong></div>
              </div>

              <div className="product-use">
                <strong>Applications:</strong> {p.use}
              </div>
              <Link to="/contact" className="btn-primary product-btn">Request Quote</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Bulk Order Banner */}
      <div className="bulk-banner">
        <div className="bulk-content">
          <div>
            <h3>🏭 Looking for Bulk Orders?</h3>
            <p>We supply in bulk quantities with competitive pricing across India.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">Send Enquiry</Link>
            <a href="tel:+918048762233" className="bulk-call">📞 +91-8048762233</a>
          </div>
        </div>
      </div>

      {/* Molecule decoration */}
      <div className="floating-molecules">
        {[...Array(8)].map((_, i) => (
          <div key={i} className={`mol mol-${i + 1}`}>
            <svg viewBox="0 0 40 40" width="40" height="40">
              <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(0,200,255,0.2)" strokeWidth="1.5"/>
              <circle cx="20" cy="20" r="6" fill="rgba(0,87,184,0.15)"/>
            </svg>
          </div>
        ))}
      </div>
    </div>
  )
}
