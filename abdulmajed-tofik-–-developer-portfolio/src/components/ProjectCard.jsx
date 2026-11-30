import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Code2,
  Compass,
  Eye,
  FolderGit2,
  Info,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

const STATUS_ICONS = {
  completed: CheckCircle2,
  in_progress: Clock3,
  prototype: Compass,
};

export default function ProjectCard({ project, onViewDetails, index = 0 }) {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const [linkNotice, setLinkNotice] = useState('');

  const title = project.title[language] || project.title.en;
  const summary = project.summary[language] || project.summary.en;
  const roleText =
    project.caseStudy?.role?.[language] || project.caseStudy?.role?.en || '';
  const statusLabel = t.projects.statuses[project.status] || project.status;
  const categoryLabel =
    t.projects.filters[project.primaryCategory] || project.primaryCategory;

  const handleMissingLink = (typeLabel) => {
    setLinkNotice(`${typeLabel}: ${t.projects.linkPendingNotice}`);
    window.setTimeout(() => {
      setLinkNotice((current) =>
        current.startsWith(typeLabel) ? '' : current
      );
    }, 4500);
  };

  const StatusIcon = STATUS_ICONS[project.status] || CheckCircle2;

  return (
    <article
      className="project-card"
      style={{ '--stagger-index': index }}
    >
      <button
        type="button"
        className="project-card__media-btn"
        onClick={() => onViewDetails(project)}
        aria-label={`${title} — ${t.projects.buttons.viewDetails}`}
      >
        <div className="project-card__media">
          {!imgError && project.image ? (
            <img
              src={project.image}
              alt={title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="project-card__img"
            />
          ) : (
            <div className="project-card__fallback" aria-hidden="true">
              <Code2 size={28} strokeWidth={1.6} />
              <span>{title}</span>
            </div>
          )}
          <span className="project-card__media-overlay" aria-hidden="true">
            <Eye size={15} />
            <span>{t.projects.buttons.inspectWork}</span>
          </span>
        </div>
      </button>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className={`project-status project-status--${project.status}`}>
            <StatusIcon size={13} aria-hidden="true" />
            <span>{statusLabel}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <h3 className="project-card__title">
          <button
            type="button"
            className="project-card__title-btn"
            onClick={() => onViewDetails(project)}
          >
            {title}
          </button>
        </h3>
        {roleText && (
          <p className="project-card__role">
            <span>{t.projects.modal.role}:</span> {roleText}
          </p>
        )}
        <p className="project-card__summary">{summary}</p>

        <ul className="project-card__stack" aria-label={t.projects.modal.stack}>
          {project.technologies.map((tech) => (
            <li key={tech} className="project-card__tech-item">
              {tech}
            </li>
          ))}
        </ul>

        {linkNotice && (
          <p className="project-card__notice" role="status">
            <Info size={14} aria-hidden="true" />
            <span>{linkNotice}</span>
          </p>
        )}

        <div className="project-card__actions">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action project-action--primary"
            >
              <span>{t.projects.buttons.liveDemo}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              className="project-action project-action--muted"
              onClick={() => handleMissingLink(t.projects.buttons.liveDemo)}
            >
              <span>{t.projects.buttons.liveDemo}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action"
            >
              <FolderGit2 size={15} aria-hidden="true" />
              <span>{t.projects.buttons.githubRepo}</span>
            </a>
          ) : (
            <button
              type="button"
              className="project-action project-action--muted"
              onClick={() => handleMissingLink(t.projects.buttons.githubRepo)}
            >
              <FolderGit2 size={15} aria-hidden="true" />
              <span>{t.projects.buttons.githubRepo}</span>
            </button>
          )}

          <button
            type="button"
            className="project-action project-action--details"
            onClick={() => onViewDetails(project)}
          >
            <Eye size={15} aria-hidden="true" />
            <span>{t.projects.buttons.viewDetails}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
