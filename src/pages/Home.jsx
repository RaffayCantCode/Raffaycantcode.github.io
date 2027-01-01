import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import ExperienceSection from '../components/ExperienceSection';
import SkillsSection from '../components/SkillsSection';
import { projects } from '../data/projects';
import { useArcade } from '../context/arcade';
import { sfx } from '../utils/soundEngine';

const TOP_COUNT = 4;

const Home = () => {
  const location = useLocation();
  const { unlock } = useArcade();
  const topProjects = projects.slice(0, TOP_COUNT);

  useEffect(() => {
    if (!location.hash) return undefined;
    const id = location.hash.slice(1);
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(t);
  }, [location]);

  return (
    <>
      <Hero />

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <div className="sec-bar">
            <div className="sec-bar__title-group">
              <span className="sec-num" aria-hidden="true">
                01
              </span>
              <div>
                <h2 id="projects-title" className="section-title">
                  Selected Work
                </h2>
                <p className="section-lead">
                  Top {TOP_COUNT} featured builds across games, local-first AI, and full-stack web.
                </p>
                <p className="present-legend">
                  <span className="present-dot" aria-hidden="true" /> <b>PRESENT</b> — currently in active development
                </p>
              </div>
            </div>

            <span className="sec-counter">
              SHOWING <b>0{TOP_COUNT}</b> / {String(projects.length).padStart(2, '0')}
            </span>
          </div>

          <div className="cart-grid">
            {topProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} order={i} />
            ))}
          </div>

          <div className="projects-more">
            <Link
              to="/projects"
              className="arcade-btn arcade-btn--primary projects-more__btn"
              onClick={() => {
                sfx.load();
                unlock('COIN_OP');
              }}
              onMouseEnter={sfx.hover}
            >
              View All Projects [{String(projects.length).padStart(2, '0')}] <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ExperienceSection />
      <SkillsSection />
    </>
  );
};

export default Home;
