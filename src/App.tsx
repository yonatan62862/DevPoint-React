import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SEO from './components/SEO';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AllProjects from './pages/AllProjects';
import AccessibilityStatement from './pages/AccessibilityStatement';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import SpecialOffer from './pages/SpecialOffer';
import Footer from './components/Footer';
import CookiesBanner from './components/CookiesBanner';
import AccessibilityToolbar from './components/AccessibilityToolbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function SkipLink() {
  const { t } = useLanguage();
  return (
    <a href="#main-content" className="skip-link">
      {t('skipLink')}
    </a>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <SEO />
        <div className="min-h-screen bg-[var(--color-bg-primary)] text-white font-sans overflow-x-hidden">
          <SkipLink />
          <Navbar />
          <div id="main-content" tabIndex={-1}>
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/accessibility" element={<AccessibilityStatement />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/cookies" element={<CookiePolicy />} />
            <Route path="/special-offer" element={<SpecialOffer />} />
            </Routes>
          </div>
          <Footer />
          <CookiesBanner />
          <AccessibilityToolbar />
          <FloatingWhatsApp />
        </div>
      </Router>
    </LanguageProvider>
  );
}
