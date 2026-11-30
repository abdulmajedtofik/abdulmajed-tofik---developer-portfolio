import { useEffect, useState } from 'react';
import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import SocialLinks from './SocialLinks.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { portfolioConfig } from '../data/portfolioConfig.js';

const NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'services', key: 'services' },
  { id: 'projects', key: 'projects' },
  { id: 'experience', key: 'experience' },
  { id: 'contact', key: 'contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { t, toggleLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (y / docHeight) * 100)));
      } else {
        setScrollProgress(0);
      }

      if (y < 40) {
        setActiveSection('home');
      } else if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean);

    if (sectionElements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 1080) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    setMobileOpen(false);
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          href="#home"
          className="brand-mark"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <span className="brand-mark__monogram" aria-hidden="true">
            {portfolioConfig.brand.initials}
          </span>
          <span className="brand-mark__name">{t.brand.name}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          <ul className="desktop-nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`desktop-nav__link ${
                    activeSection === item.id ? 'is-active' : ''
                  }`}
                >
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-controls">
          <SocialLinks
            links={portfolioConfig.socials}
            variant="icons"
            iconSize={15}
            className="navbar-socials"
          />

          <button
            type="button"
            className="control-btn"
            onClick={toggleLanguage}
            aria-label={t.nav.langSwitchAria}
            title={t.nav.langSwitchAria}
          >
            <Languages size={16} aria-hidden="true" />
            <span>{t.nav.langSwitchLabel}</span>
          </button>

          <button
            type="button"
            className="control-btn control-btn--icon"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark
            }
            title={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
          >
            {theme === 'dark' ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {mobileOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="container mobile-drawer__nav" aria-label="Mobile Navigation">
          <ul className="mobile-drawer__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`mobile-drawer__link ${
                    activeSection === item.id ? 'is-active' : ''
                  }`}
                >
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer__controls">
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              className="control-btn mobile-drawer__control"
              onClick={toggleLanguage}
            >
              <Languages size={16} aria-hidden="true" />
              <span>
                {t.nav.languageLabel}: {t.nav.langSwitchLabel}
              </span>
            </button>
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              className="control-btn mobile-drawer__control"
              onClick={toggleTheme}
            >
              {theme === 'dark' ? (
                <Sun size={16} aria-hidden="true" />
              ) : (
                <Moon size={16} aria-hidden="true" />
              )}
              <span>
                {theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
              </span>
            </button>
          </div>

          <div className="mobile-drawer__socials">
            <span className="mobile-drawer__socials-label">
              {t.contact.socialsLabel}
            </span>
            <SocialLinks
              links={portfolioConfig.socials}
              variant="icons"
              iconSize={16}
              tabIndex={mobileOpen ? 0 : -1}
            />
          </div>
        </nav>
      </div>

      <div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />
    </header>
  );
}
