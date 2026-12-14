
import { useState } from 'react'
import './Signup.css'

function Signup() {
  const features = [
    'Access to all AI models',
    'Unlimited projects',
    'Team collaboration features',
    '24/7 priority support'
  ]

  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })

    setErrors({
      ...errors,
      [name]: ''
    })
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.fullname.trim()) {
      newErrors.fullname = 'Full name is required'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must contain at least 8 characters'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      alert('Frontend validation successful!')
      console.log('Form Data:', formData)
    }
  }

  return (
    <div className="signup-container">

      <section className="signup-left">
        <div className="brand">
          <span className="brand-icon">⚡</span>
          <span>AXIS AI</span>
        </div>

        <div className="left-content">
          <h1>Start your AI journey today.</h1>

          <p className="left-description">
            Join the intelligent workspace platform.
            No credit card required for the 14-day free trial.
          </p>

          <div className="features-list">
            {features.map((feature, index) => (
              <div className="feature-item" key={index}>
                <span className="check-icon">✓</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="social-proof">
            <div className="avatar-group">
              <div className="avatar">A</div>
              <div className="avatar">J</div>
              <div className="avatar">M</div>
              <div className="avatar">R</div>
            </div>

            <div className="rating">
              <div className="stars">★★★★★</div>
              <p>Loved by 10,000+ users</p>
            </div>
          </div>
        </div>
      </section>

      <section className="signup-right">
        <div className="signup-form-container">

          <h2>Create an account</h2>

          <p className="login-text">
            Already have an account?{' '}
            <a href="#">Log in</a>
          </p>

          <form onSubmit={handleSubmit} noValidate>

            <div className="form-group">
              <label htmlFor="fullname">Full Name</label>

              <input
                type="text"
                id="fullname"
                name="fullname"
                placeholder="John Doe"
                value={formData.fullname}
                onChange={handleChange}
              />

              {errors.fullname && (
                <p className="error-message">{errors.fullname}</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address</label>

              <input
                type="text"
                id="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
              />

              {errors.email && (
                <p className="error-message">{errors.email}</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <input
                type="password"
                id="password"
                name="password"
                placeholder="8+ characters"
                value={formData.password}
                onChange={handleChange}
              />

              {errors.password && (
                <p className="error-message">{errors.password}</p>
              )}
            </div>

            <button type="submit" className="create-account-btn">
              Create Account
            </button>

          </form>

          <div className="divider">
            <span></span>
            <p>Or continue with</p>
            <span></span>
          </div>

          <div className="social-buttons">
            <button type="button" className="social-btn">
              <span className="google-icon">G</span>
              Continue with Google
            </button>

            <button type="button" className="social-btn">
              <span className="facebook-icon">f</span>
              Continue with Facebook
            </button>

            <button type="button" className="social-btn">
              <span className="github-icon">●</span>
              Continue with GitHub
            </button>
          </div>

          <p className="terms-text">
            By creating an account, you agree to our{' '}
            <a href="#">Terms of Service</a> and{' '}
            <a href="#">Privacy Policy</a>.
          </p>

        </div>
      </section>

    </div>
  )
}

export default Signup
