import { useState } from 'react'
import axios from 'axios'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post('/api/contact', form)
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
    setLoading(false)
  }

  const info = [
    { icon: '📍', title: 'Address', detail: 'Kalol, Gandhinagar District, Gujarat, India' },
    { icon: '📞', title: 'Phone', detail: '+91-9979634132' },
    { icon: '📧', title: 'Email', detail: 'samdaninirdhar@gmail.com' },
    { icon: '🏷️', title: 'GST No.', detail: '09AADFS5434R1ZX' },
    { icon: '🕐', title: 'Business Hours', detail: 'Mon–Sat: 9:00 AM – 6:00 PM' },
    { icon: '🚚', title: 'Supply Area', detail: 'Pan India — All States' },
  ]

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="contact-hero-bg"></div>
        <h1 className="animate-fadeUp">Contact <span>Us</span></h1>
        <p className="animate-fadeUp">We'd love to hear from you</p>
      </div>

      <section className="section contact-section">
        {/* Info Cards */}
        <div className="contact-info">
          {info.map((item, i) => (
            <div key={i} className="info-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="info-icon">{item.icon}</div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="contact-form-wrap animate-slideRight">
          <h2>Send a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Product inquiry..."
                required
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your requirements..."
                rows={5}
                required
              />
            </div>
            <button type="submit" className="btn-primary submit-btn" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Send Message ✉️'}
            </button>
            {status === 'success' && <p className="form-success">✅ Message sent successfully!</p>}
            {status === 'error'   && <p className="form-error">❌ Something went wrong. Try again.</p>}
          </form>
        </div>
      </section>
    </div>
  )
}
