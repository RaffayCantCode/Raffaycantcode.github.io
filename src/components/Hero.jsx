import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { GithubIcon, LinkedinIcon, ItchIcon } from './BrandIcons';

const Hero = () => {
  const latest = projects.find((p) => p.isNew) || projects[0];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div>
          <span className="eyebrow fade-up">
            {profile.role} · {profile.location}
          </span>

          <h1 id="hero-title" className="hero__title fade-up delay-1">
            <span className="hero__title-line">Muhammad</span>
            <span className="hero__title-line">
              Raffay Asif<span className="hero__period">.</span>
            </span>
          </h1>

          <p className="hero__lead fade-up delay-2">
            Game developer studying Computer Games Development at Air University, Islamabad. I build
            games in Unity and Unreal Engine, alongside web platforms and practical software tools.
          </p>

          <div className="hero__actions fade-up delay-3">
            <a href="#projects" className="btn btn-primary">
              View projects <ArrowDown size={17} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Get in touch
            </a>
          </div>

          <div className="hero__socials fade-up delay-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
            >
              <GithubIcon size={15} /> GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
            >
              <LinkedinIcon size={15} /> LinkedIn
            </a>
            <a
              href={profile.socials.itch}
              target="_blank"
              rel="noreferrer"
              className="hero__social-link"
            >
              <ItchIcon size={15} /> itch.io
            </a>
          </div>
        </div>

        <aside className="hero__side fade-up delay-2" aria-label="Latest project and overview">
          {latest && (
            <Link to={`/project/${latest.id}`} className="latest-box">
              <img
                src={latest.image}
                alt={`${latest.title} cover`}
                className="latest-box__thumb"
              />
              <div>
                <div className="latest-box__meta">
                  <span className="new-pill">New</span>
                  <span className="latest-box__label">Latest release</span>
                </div>
                <div className="latest-box__title">{latest.title}</div>
                <div className="latest-box__sub">{latest.type}</div>
              </div>
              <ArrowUpRight size={18} className="latest-box__arrow" />
            </Link>
          )}

          <dl className="facts">
            <div className="facts__row">
              <dt>Focus</dt>
              <dd>Game Development</dd>
            </div>
            <div className="facts__row">
              <dt>Education</dt>
              <dd>{profile.education.school}</dd>
            </div>
            <div className="facts__row">
              <dt>Engines</dt>
              <dd>Unity 6 · Unreal Engine 5</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
