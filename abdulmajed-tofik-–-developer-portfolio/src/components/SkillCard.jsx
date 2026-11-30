import {
  Atom,
  Braces,
  Code2,
  Database,
  FileCode2,
  Flame,
  FolderGit2,
  GitBranch,
  Layers,
  Layout,
  Palette,
  Send,
  Server,
  SquareCode,
  Table2,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

const ICON_MAP = {
  Atom,
  Braces,
  Code2,
  Database,
  FileCode2,
  Flame,
  FolderGit2,
  GitBranch,
  Layers,
  Layout,
  Palette,
  Send,
  Server,
  SquareCode,
  Table2,
  Terminal,
  Workflow,
  Wrench,
};

export function getIconComponent(name) {
  return ICON_MAP[name] || Code2;
}

export default function SkillCard({ skill }) {
  const { t } = useLanguage();
  const Icon = getIconComponent(skill.icon);
  const levelLabel = t.skills.levels[skill.level] || skill.level;
  const note = t.skills.notes[skill.noteKey] || '';

  return (
    <article className="skill-card">
      <div className="skill-card__top">
        <div className="skill-card__identity">
          <span className="skill-card__icon" aria-hidden="true">
            <Icon size={18} strokeWidth={1.85} />
          </span>
          <h4 className="skill-card__name">{skill.name}</h4>
        </div>
        <span className="skill-card__level">{levelLabel}</span>
      </div>

      {note && <p className="skill-card__note">{note}</p>}
    </article>
  );
}
