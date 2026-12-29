import { ArrowUpRight } from 'lucide-react';
import { experience } from '../data/profile';
import { useInView } from '../hooks/useInView';

const XpItem = ({ item }) => {
  const [ref, visible] = useInView({ threshold: 0.15 });
  return (
    <div ref={ref} className={`timeline__item reveal ${visible ? 'is-visible' : ''}`}>
      <span className="timeline__node" aria-hidden="true" />
      <article className="xp-card">
        <div className="xp-card__head">
          <div>
            <h3 className="xp-card__role">{item.role}</h3>
            {item.url ? (
              <a href={item.url} target="_blank" rel="noreferrer" className="xp-card__company">
                {item.company} <ArrowUpRight size={15} />
              </a>
            ) : (
              <span className="xp-card__company">{item.company}</span>
            )}
          </div>
          <span className="xp-card__period">{item.period}</span>
        </div>
        <p className="xp-card__summary">{item.summary}</p>
        {item.bullets.length > 0 && (
          <ul className="dot-list">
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
      </article>
    </div>
  );
};

const ExperienceSection = () => (
  <section className="section section--dark" id="experience" aria-labelledby="xp-title">
    <div className="container">
      <div className="section-head">
        <div className="section-head__text">
          <span className="eyebrow">Background</span>
          <h2 id="xp-title" className="section-title">
            Experience &amp; Education
          </h2>
        </div>
      </div>
      <div className="timeline">
        {experience.map((item) => (
          <XpItem key={item.role} item={item} />
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
