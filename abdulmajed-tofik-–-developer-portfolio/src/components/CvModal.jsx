import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Info, Printer, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { portfolioConfig } from '../data/portfolioConfig.js';
import { educationEntries } from '../data/experience.js';
import { projectsData } from '../data/projects.js';
import { skillCategories } from '../data/skills.js';
import { verifyCvPdfAvailable } from '../utils/cv.js';

export default function CvModal({ isOpen, onClose }) {
  const { language, t } = useLanguage();
  const [hasPdf, setHasPdf] = useState(false);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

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

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    previousFocusRef.current = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel modal-panel--wide cv-modal">
        <div className="modal-header">
          <div className="modal-meta">
            <FileText size={15} aria-hidden="true" />
            <span>{t.cv.modalTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{hasPdf ? t.cv.statusReady : t.cv.statusPending}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label={t.cv.modalClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {!hasPdf && (
          <div className="modal-notice">
            <Info size={16} aria-hidden="true" />
            <span>{t.cv.descriptionPending}</span>
          </div>
        )}

        <div className="cv-sheet" id="printable-cv">
          <header className="cv-sheet__header">
            <div>
              <h3 id="cv-modal-title" className="cv-sheet__name">
                {t.brand.name}
              </h3>
              <p className="cv-sheet__role">{t.brand.roleLine}</p>
            </div>
            <div className="cv-sheet__contact">
              <a href={portfolioConfig.contact.emailHref}>
                {portfolioConfig.contact.email}
              </a>
              <span>
                {portfolioConfig.contact.location[language] ||
                  portfolioConfig.contact.location.en}
              </span>
              {portfolioConfig.socials
                .filter((item) => item.id === 'github' || item.id === 'linkedin')
                .map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.name}: {item.handle}
                  </a>
                ))}
            </div>
          </header>

          <section className="cv-sheet__section">
            <h4>{t.cv.sections.summary}</h4>
            <p>{t.about.lead}</p>
          </section>

          <section className="cv-sheet__section">
            <h4>{t.cv.sections.education}</h4>
            {educationEntries.map((edu) => (
              <div key={edu.id} className="cv-sheet__item">
                <div className="cv-sheet__item-head">
                  <strong>{edu.title[language] || edu.title.en}</strong>
                  <span>{edu.period[language] || edu.period.en}</span>
                </div>
                <p className="cv-sheet__sub">
                  {edu.institution[language] || edu.institution.en}
                </p>
                <p>{edu.description[language] || edu.description.en}</p>
              </div>
            ))}
          </section>

          <section className="cv-sheet__section">
            <h4>{t.cv.sections.skills}</h4>
            <div className="cv-sheet__skills">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="cv-sheet__skill-row">
                  <strong>{t.skills.categories[cat.id]}:</strong>{' '}
                  <span>{cat.skills.map((s) => s.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="cv-sheet__section">
            <h4>{t.cv.sections.projects}</h4>
            {projectsData.map((proj) => (
              <div key={proj.id} className="cv-sheet__item">
                <div className="cv-sheet__item-head">
                  <strong>{proj.title[language] || proj.title.en}</strong>
                  <span>
                    {t.projects.statuses[proj.status]} · {proj.year}
                  </span>
                </div>
                <p>{proj.summary[language] || proj.summary.en}</p>
                <p className="cv-sheet__tech">
                  {proj.technologies.join(' · ')}
                </p>
              </div>
            ))}
          </section>
        </div>

        <div className="modal-footer">
          {hasPdf && (
            <a
              href={portfolioConfig.cv.pdfUrl}
              download={portfolioConfig.cv.fileName}
              className="btn btn--primary btn--sm"
            >
              <Download size={15} aria-hidden="true" />
              <span>{t.cv.downloadBtn}</span>
            </a>
          )}
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => window.print()}
          >
            <Printer size={15} aria-hidden="true" />
            <span>{t.cv.printBtn}</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={onClose}
          >
            {t.projects.buttons.close}
          </button>
        </div>
      </div>
    </div>
  );
}
