import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <img src="/assets/logo2.png" alt="DozzynetEnterprise" className="footer__logo" />
          <p>Building digital skills, creating opportunities and helping communities make meaningful use of technology.</p>
        </div>
        <div><h5>Explore</h5><ul><li><Link to="/">Home</Link></li><li><Link to="/about">About</Link></li><li><Link to="/programmes">Learning</Link></li><li><Link to="/services">Services</Link></li><li><Link to="/blog">Blog</Link></li><li><Link to="/contact">Contact</Link></li></ul></div>
        <div><h5>Start learning</h5><p>Ready to build a practical digital skill?</p><Link className="footer__cta" to="/programmes">Explore programmes →</Link></div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} DozzynetEnterprise. All rights reserved.</p>
    </footer>
  );
}
