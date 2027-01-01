import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { experience } from '../data/profile';
import { useInView } from '../hooks/useInView';
import { sfx } from '../utils/soundEngine';

const LedgerEntry = ({ item, index }) => {
  const [ref, visible] = useInView({ threshold: 0.15 });
  const done = item.quest === 'QUEST CLEARED';
  return (
    <article ref={ref} className={`ledger__row reveal ${visible ? 'is-visible' : ''}`}>
      <div className="ledger__meta">
        <span className="ledger__idx">LOG-0{index + 1}</span>
        <span className="ledger__period">{item.period}</span>
        <span className={`ledger__state ${done ? 'is-done' : ''}`}>{done ? 'COMPLETED' : 'ACTIVE'}</span>
      </div>

      <div className="ledger__main">
        <h3 className="ledger__role">{item.role}</h3>
        <div className="ledger__subrow">
          {item.url ? (
            <a href={item.url} target="_blank" rel="noreferrer" className="ledger__org">
              {item.company} <ArrowUpRight size={14} />
            </a>
          ) : (
            <p className="ledger__org">{item.company}</p>
          )}
          {item.projectLink && (
            <Link to={item.projectLink.to} className="ledger__project-link" onClick={() => sfx.load()}>
              <span>Project: {item.projectLink.label}</span>
              <ArrowRight size={13} />
            </Link>
          )}
        </div>

        <p className="ledger__summary">{item.summary}</p>

        {item.bullets.length > 0 && (
          <ul className="ledger__bullets">
            {item.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}

        <div className="tag-list">
          {item.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

const ExperienceSection = () => (
  <section className="section section--ruled" id="experience" aria-labelledby="xp-title">
    <div className="container exp-layout">
      <div className="exp-layout__rail">
        <span className="sec-num" aria-hidden="true">
          02
        </span>
        <h2 id="xp-title" className="section-title">
          Experience &amp; Education
        </h2>
        <p className="section-lead">
          Applied AI/ML and web engineering internships alongside formal coursework in game programming, graphics, and
          software systems.
        </p>
      </div>

      <div className="ledger">
        {experience.map((item, i) => (
          <LedgerEntry key={`${item.role}-${item.company}`} item={item} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
