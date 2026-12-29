import { Code2, Gamepad2, Database, Wrench } from 'lucide-react';
import { skills } from '../data/profile';
import { useInView } from '../hooks/useInView';

const icons = { code: Code2, gamepad: Gamepad2, database: Database, wrench: Wrench };

const SkillCell = ({ group }) => {
  const [ref, visible] = useInView({ threshold: 0.15 });
  const Icon = icons[group.icon];
  return (
    <article ref={ref} className={`skill-cell reveal ${visible ? 'is-visible' : ''}`}>
      <div className="skill-cell__top">
        <span className="skill-cell__icon">
          <Icon size={20} />
        </span>
        <span className="skill-cell__id">{group.id}</span>
      </div>
      <h3 className="skill-cell__title">{group.title}</h3>
      <div className="tag-list">
        {group.items.map((s) => (
          <span key={s} className="tag">
            {s}
          </span>
        ))}
      </div>
    </article>
  );
};

const SkillsSection = () => (
  <section className="section" id="skills" aria-labelledby="skills-title">
    <div className="container">
      <div className="section-head">
        <div className="section-head__text">
          <span className="eyebrow">Toolkit</span>
          <h2 id="skills-title" className="section-title">
            Technical Skills
          </h2>
          <p className="section-lead">
            The engines, languages, and tools I work with across game and web projects.
          </p>
        </div>
      </div>
      <div className="skills-grid">
        {skills.map((g) => (
          <SkillCell key={g.id} group={g} />
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
