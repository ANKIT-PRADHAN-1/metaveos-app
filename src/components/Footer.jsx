import { FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="advanced-footer">
      <div className="footer-glow-bar"></div>
      <div className="footer-grid">
        <div className="footer-brand">
          <img src={logo} alt="Metaveos Logo" style={{ height: '60px', width: 'auto', marginBottom: '1rem' }} />
          <p className="footer-mission" style={{ color: 'var(--accent-blue)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 900 }}>Consultancy Pvt Ltd</p>
          <p className="footer-mission">
            Metaveos provides elite Cybersecurity, AI-driven Marketing, and Advanced Web Solutions for modern businesses. Securing & Scaling Your Digital Empire.
          </p>
        </div>
        
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#solutions">Solutions</a>
          <a href="#industries">Industries</a>
          <a href="#contact">Contact</a>
        </div>
        
        <div className="footer-links">
          <h4>Legal Support</h4>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
          <Link to="/support">Support Center</Link>
        </div>
        
        <div className="footer-socials">
          <h4>Connect</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            <a href="mailto:management@chandanbusinessmanagement.com" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>management@chandanbusinessmanagement.com</a>
          </p>
          <div className="social-icons-container">
            <a href="https://www.linkedin.com/company/metaveos-technologies-pvt-ltd/" target="_blank" rel="noreferrer" className="social-icon">
              <FaLinkedinIn />
            </a>
            <a href="https://www.instagram.com/metaveos_consultancy?igsh=MWtmbHYyajh0c2R2dw==" target="_blank" rel="noreferrer" className="social-icon">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom-bar">
        <p>© 2026 Metaveos Consultancy Pvt Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
