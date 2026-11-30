import { useEffect, useState } from 'react';
import { Briefcase, Download, Eye, FileText, GraduationCap, Info } from 'lucide-react';
import Button from '../components/Button.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { educationEntries, experienceEntries } from '../data/experience.js';
import { portfolioConfig } from '../data/portfolioConfig.js';
import { useScrollReveal } from '../hooks/usePortfolioEffects.js';
import { openOrDownloadCv, verifyCvPdfAvailable } from '../utils/cv.js';

export default function Experience({ onOpenCv }) {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useScrollReveal();
  const [hasPdf, setHasPdf] = useState(false);

  useEffect(() => {
    let active = true;
    verifyCvPdfAvailable(portfolioConfig.cv.pdfUrl).then((available) => {
      if (active) {
        setHasPdf(available);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleDownloadCv = () => {
    openOrDownloadCv(onOpenCv);
  };

  return (
    <section
      id="experience"
      ref={ref}
      className={`section section--surface reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">{t.experience.kicker}</p>
          <h2 className="section-heading">{t.experience.heading}</h2>
          <p className="section-subtitle">{t.experience.subtitle}</p>
        </div>

        <div className="timeline-columns">
          <div className="timeline-column">
            <div className="timeline-column__header">
              <GraduationCap size={19} aria-hidden="true" />
              <h3>{t.experience.educationTitle}</h3>
            </div>

            <div className="timeline-list">
              {educationEntries.map((entry) => {
                const courses = entry.coursework[language] || entry.coursework.en;
                return (
                  <article key={entry.id} className="timeline-item">
                    <span className="timeline-item__marker" aria-hidden="true" />
                    <p className="timeline-item__period">
                      {entry.period[language] || entry.period.en}
                    </p>
                    <h4 className="timeline-item__title">
                      {entry.title[language] || entry.title.en}
                    </h4>
                    <p className="timeline-item__org">
                      {entry.institution[language] || entry.institution.en}
                    </p>
                    <p className="timeline-item__desc">
                      {entry.description[language] || entry.description.en}
                    </p>
                    <div className="timeline-item__meta-block">
                      <span className="timeline-item__meta-label">
                        {t.experience.courseworkLabel}:
                      </span>
                      <p className="timeline-item__meta-list">
                        {courses.join(' · ')}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="timeline-column">
            <div className="timeline-column__header">
              <Briefcase size={19} aria-hidden="true" />
              <h3>{t.experience.experienceTitle}</h3>
            </div>

            <div className="timeline-list">
              {experienceEntries.map((entry) => (
                <article key={entry.id} className="timeline-item">
                  <span className="timeline-item__marker" aria-hidden="true" />
                  <p className="timeline-item__period tabular-nums">
                    {entry.period[language] || entry.period.en}
                  </p>
                  <h4 className="timeline-item__title">
                    {entry.role[language] || entry.role.en}
                  </h4>
                  <p className="timeline-item__org">
                    {entry.context[language] || entry.context.en}
                  </p>
                  <p className="timeline-item__desc">
                    {entry.description[language] || entry.description.en}
                  </p>
                  <p className="timeline-item__meta-list">
                    {entry.tags.join(' · ')}
                  </p>
                </article>
              ))}
            </div>

            <p className="timeline-future-note">{t.experience.futureNote}</p>
          </div>
        </div>

        <div className="cv-banner" id="cv">
          <div className="cv-banner__content">
            <div className="cv-banner__kicker">
              <FileText size={16} aria-hidden="true" />
              <span>{t.cv.kicker}</span>
              <span aria-hidden="true">·</span>
              <span>{hasPdf ? t.cv.statusReady : t.cv.statusPending}</span>
            </div>
            <h3 className="cv-banner__title">{t.cv.heading}</h3>
            <p className="cv-banner__desc">
              {hasPdf ? t.cv.descriptionReady : t.cv.descriptionPending}
            </p>
            {!hasPdf && (
              <p className="cv-banner__hint">
                <Info size={14} aria-hidden="true" />
                <span>public/documents/{portfolioConfig.cv.fileName}</span>
              </p>
            )}
          </div>

          <div className="cv-banner__actions">
            <Button variant="primary" onClick={handleDownloadCv}>
              <Download size={16} aria-hidden="true" />
              <span>{hasPdf ? t.cv.downloadBtn : t.cv.printBtn}</span>
            </Button>
            <Button variant="secondary" onClick={onOpenCv}>
              <Eye size={16} aria-hidden="true" />
              <span>{t.cv.previewBtn}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
