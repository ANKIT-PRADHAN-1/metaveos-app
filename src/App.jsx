import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import HireUs from './pages/HireUs';
import ParticleBackground from './components/ParticleBackground';

import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import SupportCenter from './pages/SupportCenter';

function App() {
  return (
    <Router>
      <div className="mesh-bg"></div>
      <ParticleBackground />
      <div className="grid-overlay"></div>
      <div className="global-layout">
        <Navbar />
        <main className="main-content" style={{ padding: 0 }}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/hire-us" element={<HireUs />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/support" element={<SupportCenter />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
