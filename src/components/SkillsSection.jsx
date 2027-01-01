import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { skills, skillMatchers } from '../data/profile';
import { projects } from '../data/projects';
import { useInView } from '../hooks/useInView';
import { useArcade } from '../context/arcade';
import { sfx } from '../utils/soundEngine';

const projectsForSkill = (skill) => {
  const keys = skillMatchers[skill] || [skill];
  return projects.filter((p) =>
    keys.some((k) => {
      if (k === '__github__') return p.links.some((l) => l.kind === 'github');
      if (k === '__live__') return p.links.some((l) => l.kind === 'live');
      return p.tags.includes(k);
    })
  );
};

const SkillRow = ({ group, selected, matches, onSelect, onClear, counts }) => {
  const [ref, visible] = useInView({ threshold: 0.12 });
  const trayRef = useRef(null);
  const isActiveRow = selected !== null && group.items.includes(selected);

  useEffect(() => {
    if (isActiveRow && trayRef.current) {
      trayRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [isActiveRow, selected]);

  return (
    <div ref={ref} className={`patch-row reveal ${visible ? 'is-visible' : ''} ${isActiveRow ? 'is-expanded' : ''}`}>
      <div className="patch-row__head">
        <span className="patch-row__id">{group.id}</span>
        <h3 className="patch-row__title">{group.title}</h3>
      </div>

      <div className="patch-row__content">
        <div className="patch-row__keys">
          {group.items.map((s) => {
            const count = counts[s] || 0;
            const active = selected === s;
            return (
              <button
                key={s}
                type="button"
                className={`keycap ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onSelect(s)}
                onMouseEnter={sfx.hover}
              >
                <span>{s}</span>
                {count > 0 && <span className="keycap__count">{count}</span>}
              </button>
            );
          })}
        </div>

        {isActiveRow && (
          <div ref={trayRef} className="xref xref--inline" aria-live="polite">
            <div className="xref__bar">
              <span>
                USED IN // <b>{selected.toUpperCase()}</b> ({matches.length}{' '}
                {matches.length === 1 ? 'PROJECT' : 'PROJECTS'})
              </span>
              <button
                type="button"
                className="xref__close"
                onClick={onClear}
                aria-label={`Close ${selected} projects`}
              >
                <X size={13} />
              </button>
            </div>

            {matches.length > 0 ? (
              <div className="xref__grid">
                {matches.map((p) => (
                  <Link key={p.id} to={`/project/${p.id}`} className="mini-cart" onClick={() => sfx.load()}>
                    <img src={p.image} alt="" className={p.pixelArt ? 'is-pixel' : ''} loading="lazy" />
                    <span className="mini-cart__text">
                      <b>{p.title}</b>
                      <small>{p.type}</small>
                    </span>
                    <ArrowUpRight size={14} className="mini-cart__arrow" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="xref__empty">Applied in university coursework and internal builds — no public entry yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const { unlock } = useArcade();
  const [selected, setSelected] = useState(null);

  const counts = useMemo(() => {
    const map = {};
    skills.forEach((g) => {
      g.items.forEach((s) => {
        map[s] = projectsForSkill(s).length;
      });
    });
    return map;
  }, []);

  const matches = useMemo(() => (selected ? projectsForSkill(selected) : []), [selected]);

  const onSelect = (s) => {
    sfx.click();
    unlock('SKILL_INSPECTOR');
    setSelected((cur) => (cur === s ? null : s));
  };

  return (
    <section className="section section--ruled" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="sec-bar">
          <div className="sec-bar__title-group">
            <span className="sec-num" aria-hidden="true">
              03
            </span>
            <div>
              <h2 id="skills-title" className="section-title">
                Technical Stack
              </h2>
              <p className="section-lead">
                Tap any keycap to expand the matching projects right below it.
              </p>
            </div>
          </div>
        </div>

        <div className="patchbay">
          {skills.map((g) => (
            <SkillRow
              key={g.id}
              group={g}
              selected={selected}
              matches={matches}
              onSelect={onSelect}
              onClear={() => {
                sfx.click();
                setSelected(null);
              }}
              counts={counts}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
