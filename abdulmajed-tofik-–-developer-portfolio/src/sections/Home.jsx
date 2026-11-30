import { useState } from 'react';
import { ArrowDownRight, Download, Mail, User } from 'lucide-react';
import Button from '../components/Button.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { portfolioConfig } from '../data/portfolioConfig.js';
import { useTypingCycle } from '../hooks/usePortfolioEffects.js';
import { openOrDownloadCv } from '../utils/cv.js';

export default function Home({ onOpenCv }) {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const typedRole = useTypingCycle(t.hero.typingTitles, 58, 1750);

  const availabilityConfig = portfolioConfig.availability;
  const availabilityText = availabilityConfig.configured
    ? availabilityConfig.customLabel[language] ||
      t.hero.availabilityStates[availabilityConfig.status] ||
      t.hero.availabilityStates.available
    : t.hero.availabilityUnconfigured;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCvAction = () => {
    openOrDownloadCv(onOpenCv);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-greeting">{t.hero.greeting}</p>

          <div className="hero-role-line">
            <span className="hero-static-role">{t.hero.staticRole}</span>
            <span className="hero-role-divider" aria-hidden="true">
              /
            </span>
            <span className="hero-typed-wrap" aria-live="polite">
              <span className="hero-typed-text">{typedRole}</span>
              <span className="hero-cursor" aria-hidden="true" />
            </span>
          </div>

          <h1 className="hero-headline">{t.hero.headline}</h1>

          <p className="hero-intro">{t.hero.intro}</p>

          <div className="hero-availability">
            <span className="hero-availability__label">
              {t.hero.availabilityLabel}:
            </span>
            <span
              className={`hero-availability__value ${
                availabilityConfig.configured ? 'is-configured' : 'is-neutral'
              }`}
            >
              {availabilityText}
            </span>
          </div>

          <div className="hero-actions">
            <Button variant="primary" onClick={() => scrollTo('projects')}>
              <span>{t.hero.ctaProjects}</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </Button>

            <Button variant="secondary" onClick={handleCvAction}>
              <Download size={16} aria-hidden="true" />
              <span>{t.hero.ctaCv}</span>
            </Button>

            <Button variant="ghost" onClick={() => scrollTo('contact')}>
              <span>{t.hero.ctaContact}</span>
            </Button>

            <Button
              variant="ghost"
              href={portfolioConfig.contact.emailHref}
              ariaLabel={`${t.contact.emailDirectBtn}: ${portfolioConfig.contact.email}`}
            >
              <Mail size={16} aria-hidden="true" />
              <span>{t.contact.emailDirectBtn}</span>
            </Button>
          </div>

          <div className="hero-socials">
            <SocialLinks links={portfolioConfig.socials} variant="icons" />
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            {!imgError ? (
              <img
                src={portfolioConfig.brand.profileImage}
                alt={t.brand.name}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="portrait-frame__img"
              />
            ) : (
              <div className="portrait-frame__fallback" aria-hidden="true">
                <User size={44} strokeWidth={1.4} />
                <span>{t.brand.name}</span>
              </div>
            )}
          </div>
          <p className="portrait-caption">{t.hero.portraitCaption}</p>
        </div>
      </div>

      <div className="container">
        <dl className="hero-facts">
          {t.hero.facts.map((fact) => (
            <div key={fact.label} className="hero-fact">
              <dt className="hero-fact__label">{fact.label}</dt>
              <dd className="hero-fact__value">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
