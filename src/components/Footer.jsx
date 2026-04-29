export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="nav-logo">
              <svg viewBox="0 0 32 32" fill="none" width="32" height="32">
                <circle cx="16" cy="16" r="15" fill="#2D5A3F"/>
                <path d="M16 8c-1.5 4-5 7-8 8 3 1 6.5 4 8 8 1.5-4 5-7 8-8-3-1-6.5-4-8-8z" fill="#7CB98B"/>
                <circle cx="16" cy="16" r="3" fill="#2D5A3F"/>
              </svg>
              Olive
            </a>
            <p>Get the latest lab testing data sent directly to your inbox.</p>
            <div className="footer-newsletter">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore More Olive Tools</h4>
            <a href="#">Explore Foods</a>
            <a href="#">Allergy Scanner App</a>
            <a href="#">Gluten Free Scanner</a>
            <a href="#">Dairy Free App</a>
            <a href="#">Food Ingredient Checker</a>
          </div>

          <div className="footer-col">
            <h4>About</h4>
            <a href="#">Blog</a>
            <a href="#">Email us</a>
            <a href="#">Contact us</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Olive Inc.</span>
          <div className="footer-legal">
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Refund Policy</a>
            <a href="#">Medical Consent</a>
            <a href="#">Sign in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
