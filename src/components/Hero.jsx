import { useState, useEffect, useRef } from 'react'
import './Hero.css'
import logo from '../pics/logo.png'
import heroImage from '../pics/hero.png'
import heroLeftTop from '../pics/hero-left-top.png'
import heroLeftBottom from '../pics/hero-left-bottom.png'
import heroRightImage from '../pics/hero-right-image.png'

const Hero = () => {
  const [selectedRole, setSelectedRole] = useState('Photographers')
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const roles = ['Photographers', 'Designers', 'Illustrators', 'Videographers', 'Artists']

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  return (
    <section className="hero-section">
      {/* Simple Clean Header */}
      <nav className="simple-nav">
        <div className="nav-wrapper">
          <div className="nav-left">
            <div className="logo-box">
              <img src={logo} alt="Logo" className="logo-img" />
            </div>
            <a href="#pricing" className="nav-link">Pricing</a>
            <a href="#creative-hub" className="nav-link">Creative Hub</a>
          </div>

          <div className="nav-center">
            <a href="#creatives" className="nav-link-center nav-link-center-active">Creatives</a>
            <a href="#clients" className="nav-link-center">Clients</a>
          </div>

          <div className="nav-right">
            <a href="#signin" className="nav-link">Sign in</a>
            <button className="signup-button">Sign up</button>
          </div>
        </div>
      </nav>

      {/* Hero Main Content */}
      <div className="hero-main">
        <div className="hero-visual">
          {/* Floating Images */}
          <img src={heroLeftTop} alt="" className="float-img img-left-top" />
          <img src={heroLeftBottom} alt="" className="float-img img-left-bottom" />
          <img src={heroRightImage} alt="" className="float-img img-right-top" />

          {/* Central Grid */}
          <div className="central-grid">
            <img src={heroImage} alt="Creative portfolio" />
          </div>
        </div>

        {/* Hero Text Below Images */}
        <div className="hero-text-content">
          <h1 className="hero-title">Find work without looking</h1>
          <div className="hero-subtitle">
            <span className="subtitle-text">We find opportunities for</span>
            <div className="role-selector-wrapper" ref={dropdownRef}>
              <button 
                className="role-selector-btn"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <span className="role-text">{selectedRole}</span>
                <span className="arrow-right">→</span>
              </button>
              {showDropdown && (
                <div className="role-dropdown-menu">
                  {roles.map(role => (
                    <button
                      key={role}
                      className="role-option"
                      onClick={() => {
                        setSelectedRole(role)
                        setShowDropdown(false)
                      }}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Brand Logos */}
      <div className="brand-strip">
        <img src="https://logos-world.net/wp-content/uploads/2020/04/Netflix-Logo.png" alt="Netflix" className="brand-logo-img" />
        <img src="https://logos-world.net/wp-content/uploads/2020/06/National-Geographic-Logo.png" alt="National Geographic" className="brand-logo-img" />
        <div className="brand brand-oprah">O</div>
        <div className="brand brand-slashes">///</div>
        <div className="brand">size?</div>
        <div className="brand">END.</div>
        <img src="https://logos-world.net/wp-content/uploads/2020/04/Apple-Logo.png" alt="Apple" className="brand-logo-img brand-apple" />
        <div className="brand">VOGUE BUSINESS</div>
        <img src="https://logos-world.net/wp-content/uploads/2020/06/Warner-Bros-Logo.png" alt="Warner Bros" className="brand-logo-img brand-wb" />
        <img src="https://logos-world.net/wp-content/uploads/2020/06/Disney-Logo.png" alt="Disney" className="brand-logo-img brand-disney" />
      </div>
    </section>
  )
}

export default Hero
