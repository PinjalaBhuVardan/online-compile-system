import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/global.css'; 

const LandingPage = () => {
  // Checks localStorage or falls back to system preferences
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Apply theme class handler
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const features = [
    {
      title: "Easy Lodging",
      description: "Submit your grievances in less than two minutes with our simplified, intuitive forms.",
      icon: "📝"
    },
    {
      title: "Real-Time Tracking",
      description: "Monitor the live progress of your complaints from submission to final resolution.",
      icon: "⏳"
    },
    {
      title: "Dedicated Agents",
      description: "Our specialized support agents are trained to review and resolve issues efficiently.",
      icon: "🤝"
    },
    {
      title: "Secure & Confidential",
      description: "Your personal data and statements are fully encrypted and protected.",
      icon: "🛡️"
    }
  ];

  return (
    <div className="landing-container">
      {/* HEADER NAVBAR */}
      <header className="navbar-header">
        <div className="logo">
          <span>Resolve</span>Hub
        </div>
        <div className="nav-right">
          <nav className="nav-links">
            <Link to="/login" className="btn-login">Login</Link>
            <Link to="/register" className="btn-register">Register</Link>
          </nav>
          
          {/* THEME TOGGLE SWITCH BUTTON */}
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn" 
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label="Toggle Theme Layout"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-left">
            <span className="badge">🚀 Smart Grievance Management</span>
            <h1>Your Voice Matters. <br /><span className="highlight-text">We Ensure It's Heard.</span></h1>
            <p>A seamless, transparent, and efficient platform to voice your concerns, track resolutions, and get instant updates from administrative agents.</p>
            <div className="hero-cta">
              <Link to="/register" className="btn-primary">File a Complaint</Link>
              <a href="#info-section" className="btn-secondary">Learn More →</a>
            </div>
          </div>
          
          <div className="hero-right">
            <div className="image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80" 
                alt="Online Complaint System Dashboard Illustration" 
                className="hero-image"
              />
              <div className="floating-card dynamic-status">
                <span className="dot"></span> Complaint Resolved Recently
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFO CARD SECTION */}
      <section id="info-section" className="info-section">
        <div className="section-title">
          <h2>Why Choose Our System?</h2>
          <p>Streamlining accountability through modern digital grievance management.</p>
        </div>

        <div className="card-grid">
          {features.map((feature, index) => (
            <div className="info-card" key={index}>
              <div className="card-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;