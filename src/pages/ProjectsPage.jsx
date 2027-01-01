import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import { projects, categories } from '../data/projects';
import { useArcade } from '../context/arcade';
import { sfx } from '../utils/soundEngine';

const filterLabels = { all: 'ALL', game: 'GAMES', ai: 'AI & TOOLS', web: 'WEB' };

const ProjectsPage = () => {
  const { unlock } = useArcade();
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.title = 'All Projects — Muhammad Raffay Asif';
    unlock('COIN_OP');
    return () => {
      document.title = 'Muhammad Raffay Asif — Game Developer & Software / AI Engineer';
    };
  }, [unlock]);

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const counts = useMemo(() => {
    const c = { all: projects.length };
    projects.forEach((p) => {
      c[p.category] = (c[p.category] || 0) + 1;
    });
    return c;
  }, []);

  return (
    <section className="archive-page" aria-labelledby="archive-title">
      <div className="container">
        <div className="case__topbar fade-up">
          <Link to="/" className="back-link" onClick={sfx.click}>
            <ArrowLeft size={16} /> BACK TO HOME
          </Link>
          <span className="case__counter">
            ARCHIVE // <b>{String(filtered.length).padStart(2, '0')}</b> OF {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <div className="sec-bar fade-up delay-1">
          <div className="sec-bar__title-group">
            <span className="sec-num" aria-hidden="true">
              01
            </span>
            <div>
              <h1 id="archive-title" className="section-title">
                All Projects
              </h1>
              <p className="section-lead">
                Complete archive of shipped games, local-first AI &amp; ML applications, and full-stack web platforms.
              </p>
              <p className="present-legend">
                <span className="present-dot" aria-hidden="true" /> <b>PRESENT</b> — currently in active development
              </p>
            </div>
          </div>

          <div className="seg-filters" role="tablist" aria-label="Filter projects">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                className={`seg-filter ${filter === c.id ? 'is-active' : ''}`}
                onClick={() => {
                  sfx.click();
                  setFilter(c.id);
                }}
                onMouseEnter={sfx.hover}
              >
                <span>{filterLabels[c.id] || c.label}</span>
                <span className="seg-filter__count">{String(counts[c.id] || 0).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="cart-grid" key={filter}>
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} project={p} order={i} wide={filter === 'all' && i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;
