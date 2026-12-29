import { Fragment, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import ProjectConnector from '../components/ProjectConnector';
import ExperienceSection from '../components/ExperienceSection';
import SkillsSection from '../components/SkillsSection';
import { projects, categories } from '../data/projects';

const Home = () => {
  const location = useLocation();
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!location.hash) return undefined;
    const id = location.hash.slice(1);
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(t);
  }, [location]);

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

  const side = (i) => (i % 2 === 0 ? 'left' : 'right');

  return (
    <>
      <Hero />

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Selected work</span>
              <h2 id="projects-title" className="section-title">
                Projects
              </h2>
              <p className="section-lead">
                Games, web platforms, and tools — starting with my latest release.
              </p>
            </div>
            <div className="filters" role="tablist" aria-label="Filter projects">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === c.id}
                  className={`filter ${filter === c.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(c.id)}
                >
                  {c.label} <span className="filter__count">{counts[c.id] || 0}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="project-trail" key={filter}>
            {filtered.map((p, i) => (
              <Fragment key={p.id}>
                {i > 0 && (
                  <ProjectConnector from={side(i - 1)} to={side(i)} label={p.index} />
                )}
                <ProjectCard project={p} reverse={i % 2 === 1} />
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <ExperienceSection />
      <SkillsSection />
    </>
  );
};

export default Home;
