import { ArrowUp } from 'lucide-react';
import SocialLinks from './SocialLinks.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { portfolioConfig } from '../data/portfolioConfig.js';

const QUICK_LINKS = [
  'home',
  'about',
  'skills',
  'services',
  'projects',
  'experience',
  'contact',
];

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <div className="brand-mark brand-mark--footer">
            <span className="brand-mark__monogram" aria-hidden="true">
              {portfolioConfig.brand.initials}
            </span>
            <span className="brand-mark__name">{t.brand.name}</span>
          </div>
          <p className="site-footer__tagline">{t.footer.tagline}</p>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">{t.footer.quickNav}</h3>
          <ul className="site-footer__links">
            {QUICK_LINKS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => scrollToSection(e, id)}>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">{t.footer.connect}</h3>
          <SocialLinks
            links={portfolioConfig.socials}
            variant="icons"
            className="site-footer__socials"
          />
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p className="site-footer__copy">
          © <span className="tabular-nums">{currentYear}</span> {t.brand.name}.{' '}
          {t.footer.copyright}
        </p>

        <button
          type="button"
          className="back-to-top-btn"
          onClick={scrollToTop}
          aria-label={t.footer.backToTop}
        >
          <span>{t.footer.backToTop}</span>
          <ArrowUp size={15} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
