import { useState } from 'react';
import { X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#" className="nav-logo">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" fill="#1B3C2D"/>
            <path d="M16 8c-1.5 4-5 7-8 8 3 1 6.5 4 8 8 1.5-4 5-7 8-8-3-1-6.5-4-8-8z" fill="#7CB98B"/>
            <circle cx="16" cy="16" r="3" fill="#1B3C2D"/>
          </svg>
          Olive
        </a>

        <div className="nav-links">
          <div className="nav-item">
            <a href="#features" onClick={(e) => { e.preventDefault(); setActiveMenu(activeMenu === 'solutions' ? null : 'solutions'); }}>
              Solutions <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div className={`mega-menu ${activeMenu === 'solutions' ? 'open' : ''}`}>
              <div className="mega-card">
                <div className="mega-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
                <div className="mega-text">
                  <h4>Allergy Scanning</h4>
                  <p>Instantly detect common allergens and protect your family.</p>
                </div>
              </div>
              <div className="mega-card">
                <div className="mega-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg></div>
                <div className="mega-text">
                  <h4>Gluten Free Scanning</h4>
                  <p>Find safe, certified gluten-free products easily.</p>
                </div>
              </div>
              <div className="mega-card">
                <div className="mega-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
                <div className="mega-text">
                  <h4>Dairy & Lactose Free</h4>
                  <p>Scan for hidden dairy ingredients in everyday foods.</p>
                </div>
              </div>
              <div className="mega-card">
                <div className="mega-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></div>
                <div className="mega-text">
                  <h4>Ingredient Checker</h4>
                  <p>Deep dive into additives, seed oils, and preservatives.</p>
                </div>
              </div>
            </div>
          </div>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">Blog</a>
          <div className="nav-item">
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveMenu(activeMenu === 'food' ? null : 'food'); }}>
              Food <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div className={`mega-menu ${activeMenu === 'food' ? 'open' : ''}`} style={{ width: '400px', gridTemplateColumns: '1fr' }}>
              <div className="mega-card">
                <div className="mega-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg></div>
                <div className="mega-text">
                  <h4>Explore All Categories</h4>
                  <p>Browse our database of 1M+ healthy products.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="nav-actions">
          <a href="#" className="nav-signin">Sign in</a>
          <a href="#" className="btn-primary">
            <svg viewBox="0 0 16 16" fill="currentColor"><path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282z"/></svg>
            Get Olive
          </a>
          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={24} /> : <><span></span><span></span><span></span></>}
          </button>
        </div>
      </div>
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <a href="#features" onClick={() => setMobileOpen(false)}>Solutions</a>
        <a href="#features" onClick={() => setMobileOpen(false)}>Features</a>
        <a href="#pricing" onClick={() => setMobileOpen(false)}>Pricing</a>
        <a href="#" onClick={() => setMobileOpen(false)}>Blog</a>
        <a href="#" onClick={() => setMobileOpen(false)}>Restaurants</a>
        <a href="#" onClick={() => setMobileOpen(false)}>Food</a>
        <a href="#" onClick={() => setMobileOpen(false)}>Sign in</a>
      </div>
    </nav>
  );
}
