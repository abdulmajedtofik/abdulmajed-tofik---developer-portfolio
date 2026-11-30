import { useState } from 'react';
import { User } from 'lucide-react';
import SocialLinks from '../components/SocialLinks.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { portfolioConfig } from '../data/portfolioConfig.js';
import { useScrollReveal } from '../hooks/usePortfolioEffects.js';

export default function About() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollReveal();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">{t.about.kicker}</p>
          <h2 className="section-heading">{t.about.heading}</h2>
        </div>

        <div className="about-layout">
          <div className="about-media">
            <div className="about-portrait">
              {!imgError ? (
                <img
                  src={portfolioConfig.brand.profileImage}
                  alt={t.brand.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="about-portrait__img"
                />
              ) : (
                <div className="portrait-frame__fallback" aria-hidden="true">
                  <User size={40} strokeWidth={1.4} />
                  <span>{t.brand.name}</span>
                </div>
              )}
            </div>

            <div className="about-socials">
              <span className="about-socials__label">
                {t.contact.socialsLabel}
              </span>
              <SocialLinks links={portfolioConfig.socials} variant="icons" />
            </div>
          </div>

          <div className="about-copy">
            <p className="about-lead">{t.about.lead}</p>
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="about-paragraph">
                {paragraph}
              </p>
            ))}

            <div className="about-pillars">
              {t.about.cards.map((card, idx) => (
                <article key={card.title} className="about-pillar">
                  <span className="about-pillar__num tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="about-pillar__title">{card.title}</h3>
                  <p className="about-pillar__text">{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
