import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Navbar.css';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    if (location.pathname !== '/') return;

    const handleScroll = () => {
      const sections = ['home', 'solutions', 'industries', 'contact'];
      let current = '';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust threshold to set it active when near middle
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.3) {
            current = section;
          }
        }
      }
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (id) => {
    closeMenu();
    if (location.pathname !== '/') return; // Will let standard Link fallback handle if off root
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isHome = location.pathname === '/';

  return (
    <nav className="navbar glass">
      <div className="logo-container">
        <Link to="/" onClick={closeMenu} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="Metaveos Logo" style={{ height: '48px', width: 'auto' }} />
        </Link>
      </div>
      <div className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
        {isHome ? (
          <>
            <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a>
            <a href="#solutions" onClick={(e) => { e.preventDefault(); handleNavClick('solutions'); }} className={`nav-link ${activeSection === 'solutions' ? 'active' : ''}`}>Solutions</a>
            <a href="#industries" onClick={(e) => { e.preventDefault(); handleNavClick('industries'); }} className={`nav-link ${activeSection === 'industries' ? 'active' : ''}`}>Industries</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }} className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
          </>
        ) : (
          <>
            <Link to="/#home" onClick={closeMenu} className="nav-link">Home</Link>
            <Link to="/#solutions" onClick={closeMenu} className="nav-link">Solutions</Link>
            <Link to="/#industries" onClick={closeMenu} className="nav-link">Industries</Link>
            <Link to="/#contact" onClick={closeMenu} className="nav-link">Contact</Link>
          </>
        )}
        <Link to="/hire-us" onClick={closeMenu} className="hire-btn mobile-only-btn">Hire Us</Link>
      </div>
      <div className="navbar-actions">
        <Link to="/hire-us" className="hire-btn desktop-btn">Hire Us</Link>
        <div className={`hamburger ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </div>
    </nav>
  );
}
