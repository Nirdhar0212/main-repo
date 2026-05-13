import './About.css'

const timeline = [
  { year: '2010', event: 'Shailja Industries founded in Kalol, Gandhinagar District, Gujarat' },
  { year: '2012', event: 'Expanded production capacity for Copper Sulphate Pentahydrate' },
  { year: '2015', event: 'Added Ferrous Sulphate & Zinc Sulphate to product range' },
  { year: '2018', event: 'Reached 100+ active clients across North India' },
  { year: '2021', event: 'GST verified & upgraded manufacturing facility' },
  { year: '2025', event: 'Serving 200+ clients with Pan-India delivery network' },
]

const values = [
  { icon: '🎯', title: 'Precision', desc: 'Every batch tested to meet exact purity specifications before dispatch.' },
  { icon: '🌍', title: 'Reliability', desc: 'Consistent supply with on-time delivery across India.' },
  { icon: '🤝', title: 'Integrity', desc: 'Transparent pricing, honest dealings and long-term partnerships.' },
  { icon: '🚀', title: 'Quality First', desc: 'Strict quality control at every stage of manufacturing.' },
]

const companyInfo = [
  { label: 'Company Name', value: 'Shailja Industries' },
  { label: 'Nature of Business', value: 'Manufacturer & Supplier' },
  { label: 'Year of Establishment', value: '2010' },
  { label: 'GST Number', value: '09AADFS5434R1ZX' },
  { label: 'Location', value: 'Kalol, Gandhinagar District, Gujarat' },
  { label: 'Products', value: 'Copper Sulphate, Ferrous Sulphate, Zinc Sulphate' },
  { label: 'Supply Area', value: 'Pan India' },
  { label: 'Payment Mode', value: 'NEFT / RTGS / Cheque / Cash' },
]

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero">
        <div className="about-hero-bg"></div>
        <h1 className="animate-fadeUp">About <span>Us</span></h1>
        <p className="animate-fadeUp">Shailja Industries — Kalol, Gandhinagar, Gujarat · Est. 2010</p>
      </div>

      {/* Mission */}
      <section className="section mission-section">
        <div className="mission-visual">
          <div className="atom-animation">
            <svg viewBox="0 0 300 300" width="300" height="300">
              <defs>
                <radialGradient id="atomGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0057b8"/>
                  <stop offset="100%" stopColor="#001a4d"/>
                </radialGradient>
              </defs>
              <circle cx="150" cy="150" r="35" fill="url(#atomGrad)"/>
              <text x="133" y="157" fontSize="16" fill="white" fontWeight="bold">CuSO₄</text>
              <ellipse cx="150" cy="150" rx="100" ry="40" fill="none" stroke="#00c8ff" strokeWidth="1.5" opacity="0.5" className="orbit-1"/>
              <ellipse cx="150" cy="150" rx="100" ry="40" fill="none" stroke="#4da6ff" strokeWidth="1.5" opacity="0.5" className="orbit-2"/>
              <ellipse cx="150" cy="150" rx="100" ry="40" fill="none" stroke="#00c8ff" strokeWidth="1.5" opacity="0.5" className="orbit-3"/>
              <circle cx="250" cy="150" r="8" fill="#00c8ff" className="electron-1"/>
              <circle cx="75"  cy="150" r="8" fill="#4da6ff" className="electron-2"/>
              <circle cx="150" cy="50"  r="8" fill="#00c8ff" className="electron-3"/>
            </svg>
          </div>
        </div>
        <div className="mission-text animate-slideRight">
          <p className="section-subtitle" style={{ textAlign: 'left' }}>Who We Are</p>
          <h2 className="section-title" style={{ textAlign: 'left', fontSize: '2rem' }}>
            Shailja <span>Industries</span>
          </h2>
          <p>
            Established in 2010, <strong>Shailja Industries</strong> is a leading manufacturer
            and supplier of industrial chemicals based in <strong>Kalol, Gandhinagar District, Gujarat</strong>. We
            specialize in the production of <strong>Copper Sulphate</strong> (Pentahydrate,
            Monohydrate & Anhydrous), <strong>Ferrous Sulphate</strong>, and <strong>Zinc Sulphate</strong>.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Our products serve a wide range of industries including agriculture, electroplating,
            textile dyeing, water treatment, and animal nutrition. With a strong focus on
            quality and customer satisfaction, we have built a trusted network of 200+ clients
            across India.
          </p>
          <p style={{ marginTop: '1rem' }}>
            📍 Kalol, Gandhinagar District, Gujarat, India
          </p>
        </div>
      </section>

      {/* Company Info Table */}
      <section className="section company-info-section">
        <p className="section-subtitle">Quick Facts</p>
        <h2 className="section-title">Company <span>Profile</span></h2>
        <div className="company-table">
          {companyInfo.map((row, i) => (
            <div key={i} className="company-row" style={{ animationDelay: `${i * 0.07}s` }}>
              <span className="company-label">{row.label}</span>
              <span className="company-value">{row.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <p className="section-subtitle">What Drives Us</p>
        <h2 className="section-title">Our <span>Core Values</span></h2>
        <div className="values-grid">
          {values.map((v, i) => (
            <div key={i} className="value-card" style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="value-icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="section timeline-section">
        <p className="section-subtitle">Our Journey</p>
        <h2 className="section-title">Company <span>Timeline</span></h2>
        <div className="timeline">
          {timeline.map((t, i) => (
            <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`} style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{t.year}</span>
                <p>{t.event}</p>
              </div>
            </div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </section>
    </div>
  )
}
