import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Auth.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.post('/api/auth/login', form)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials')
    }
    setLoading(false)
  }

  return (
    <div className="auth-page">
      <div className="auth-bg">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`auth-bubble auth-bubble-${i + 1}`}></div>
        ))}
      </div>

      <div className="auth-card animate-fadeUp">
        <div className="auth-logo">
          <svg viewBox="0 0 50 50" width="52" height="52">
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
          <div>
            <div className="auth-logo-name">CuSO₄ Industries</div>
            <div className="auth-logo-sub">Welcome Back</div>
          </div>
        </div>

        <h2>Sign In</h2>
        <p className="auth-desc">Enter your credentials to access your account</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrap">
              <span className="input-icon">📧</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
            </div>
          </div>
          {error && <p className="auth-error">❌ {error}</p>}
          <button type="submit" className="btn-primary auth-btn" disabled={loading}>
            {loading ? <span className="spinner"></span> : 'Sign In →'}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}
