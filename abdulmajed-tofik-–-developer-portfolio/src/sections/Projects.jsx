import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { projectsData } from '../data/projects.js';
import { useScrollReveal } from '../hooks/usePortfolioEffects.js';

const FILTER_KEYS = ['all', 'web', 'mobile', 'fullstack', 'uiux'];

export default function Projects() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { all: projectsData.length };
    FILTER_KEYS.slice(1).forEach((key) => {
      counts[key] = projectsData.filter((p) => p.categories.includes(key)).length;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return projectsData;
    }
    return projectsData.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section
      id="projects"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">{t.projects.kicker}</p>
          <h2 className="section-heading">{t.projects.heading}</h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </div>

        <div
          className="filter-bar"
          role="group"
          aria-label={t.projects.heading}
        >
          {FILTER_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={activeFilter === key}
              onClick={() => setActiveFilter(key)}
              className={`filter-tab ${activeFilter === key ? 'is-active' : ''}`}
            >
              <span>{t.projects.filters[key]}</span>
              <span className="filter-tab__count tabular-nums">
                {categoryCounts[key]}
              </span>
            </button>
          ))}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onViewDetails={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <p className="projects-empty">{t.projects.emptyFilter}</p>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
