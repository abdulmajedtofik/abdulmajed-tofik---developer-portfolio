import {
  ArrowRight,
  Database,
  Globe,
  Layers,
  PenTool,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useScrollReveal } from '../hooks/usePortfolioEffects.js';

const SERVICE_ICONS = {
  Globe,
  Layers,
  Smartphone,
  Database,
  PenTool,
  ShieldCheck,
};

export default function Services({ onSelectService }) {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollReveal();

  const handleInquiry = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">{t.services.kicker}</p>
          <h2 className="section-heading">{t.services.heading}</h2>
          <p className="section-subtitle">{t.services.subtitle}</p>
        </div>

        <div className="services-grid">
          {t.services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Globe;
            return (
              <article key={service.id} className="service-card">
                <div className="service-card__top">
                  <span className="service-card__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="service-card__index tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <button
                  type="button"
                  className="service-card__cta"
                  onClick={() => handleInquiry(service.title)}
                >
                  <span>{t.services.cta}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
