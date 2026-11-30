import { useEffect, useState } from 'react';
import CvModal from './components/CvModal.jsx';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import { LanguageProvider, useLanguage } from './context/LanguageContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import Experience from './sections/Experience.jsx';
import Home from './sections/Home.jsx';
import Projects from './sections/Projects.jsx';
import Services from './sections/Services.jsx';
import Skills from './sections/Skills.jsx';

function PortfolioShell() {
  const { language, t } = useLanguage();
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState(null);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }, []);

  useEffect(() => {
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute('content', language === 'am' ? 'am_ET' : 'en_US');
    }
  }, [language]);

  const handleSelectService = (serviceTitle) => {
    setPrefilledSubject({
      text: serviceTitle,
      nonce: Date.now(),
    });
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>

      <Navbar />

      <main id="main-content" className="main-content">
        <Home onOpenCv={() => setCvModalOpen(true)} />
        <About />
        <Skills />
        <Services onSelectService={handleSelectService} />
        <Projects />
        <Experience onOpenCv={() => setCvModalOpen(true)} />
        <Contact prefilledSubject={prefilledSubject} />
      </main>

      <Footer />

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
