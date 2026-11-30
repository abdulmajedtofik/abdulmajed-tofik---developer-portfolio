import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  FolderGit2,
  Info,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { socialLinks } from '../data/socialLinks.js';

export default function ProjectModal({ project, onClose }) {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) {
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
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const title = project.title[language] || project.title.en;
  const details = project.details[language] || project.details.en;
  const highlights = project.highlights[language] || project.highlights.en || [];
  const roleText =
    project.caseStudy?.role?.[language] || project.caseStudy?.role?.en || '';
  const problemText =
    project.caseStudy?.problem?.[language] ||
    project.caseStudy?.problem?.en ||
    '';
  const solutionText =
    project.caseStudy?.solution?.[language] ||
    project.caseStudy?.solution?.en ||
    '';
  const outcomeText =
    project.caseStudy?.outcome?.[language] ||
    project.caseStudy?.outcome?.en ||
    '';
  const statusLabel = t.projects.statuses[project.status] || project.status;
  const categoryLabel =
    t.projects.filters[project.primaryCategory] || project.primaryCategory;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel modal-panel--wide">
        <div className="modal-header">
          <div className="modal-meta">
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className={`project-status project-status--${project.status}`}>
              {statusLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label={t.projects.buttons.close}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <h3 id="project-modal-title" className="modal-title">
          {title}
        </h3>

        {roleText && (
          <p className="modal-role-line">
            <strong>{t.projects.modal.role}:</strong> {roleText}
          </p>
        )}

        <div className="modal-media">
          {!imgError && project.image ? (
            <img
              src={project.image}
              alt={title}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="project-card__fallback">
              <Code2 size={32} strokeWidth={1.6} />
              <span>{title}</span>
            </div>
          )}
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h4>{t.projects.modal.overview}</h4>
            <p>{details}</p>
          </div>

          {(problemText || solutionText) && (
            <div className="case-study-grid">
              {problemText && (
                <div className="case-study-block">
                  <h4>{t.projects.modal.problem}</h4>
                  <p>{problemText}</p>
                </div>
              )}
              {solutionText && (
                <div className="case-study-block">
                  <h4>{t.projects.modal.solution}</h4>
                  <p>{solutionText}</p>
                </div>
              )}
            </div>
          )}

          {outcomeText && (
            <div className="modal-section">
              <h4>{t.projects.modal.outcome}</h4>
              <p>{outcomeText}</p>
            </div>
          )}

          <div className="modal-section">
            <h4>{t.projects.modal.highlights}</h4>
            <ul className="modal-list">
              {highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4>{t.projects.modal.stack}</h4>
            <ul className="project-card__stack modal-stack-tags">
              {project.technologies.map((tech) => (
                <li key={tech} className="project-card__tech-item">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {!project.liveUrl && !project.repoUrl && (
            <div className="modal-notice">
              <Info size={16} aria-hidden="true" />
              <span>{t.projects.modal.linksNote}</span>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              <span>{t.projects.buttons.liveDemo}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              <FolderGit2 size={15} aria-hidden="true" />
              <span>{t.projects.buttons.githubRepo}</span>
            </a>
          ) : (
            socialLinks.github?.enabled &&
            socialLinks.github?.url && (
              <a
                href={socialLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <FolderGit2 size={15} aria-hidden="true" />
                <span>{t.projects.buttons.visitGithubProfile}</span>
              </a>
            )
          )}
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
