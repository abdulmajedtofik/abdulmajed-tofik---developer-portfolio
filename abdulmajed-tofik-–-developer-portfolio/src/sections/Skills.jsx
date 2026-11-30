import SkillCard, { getIconComponent } from '../components/SkillCard.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { skillCategories } from '../data/skills.js';
import { useScrollReveal } from '../hooks/usePortfolioEffects.js';

export default function Skills() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">{t.skills.kicker}</p>
          <h2 className="section-heading">{t.skills.heading}</h2>
          <p className="section-subtitle">{t.skills.subtitle}</p>
        </div>

        <div className="skills-categories">
          {skillCategories.map((category) => {
            const CategoryIcon = getIconComponent(category.icon);
            return (
              <div key={category.id} className="skills-group">
                <div className="skills-group__header">
                  <CategoryIcon size={18} aria-hidden="true" />
                  <h3 className="skills-group__title">
                    {t.skills.categories[category.id]}
                  </h3>
                </div>

                <div className="skills-grid">
                  {category.skills.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
