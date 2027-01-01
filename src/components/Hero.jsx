import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Gamepad2 } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { useArcade } from '../context/arcade';
import { sfx } from '../utils/soundEngine';
import { GithubIcon, LinkedinIcon, ItchIcon } from './BrandIcons';
import ArcadeCabinet from './ArcadeCabinet';

const useTypedRoles = (roles) => {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let r = 0;
    let c = roles[0].length;
    let phase = 'delete';
    let timer;
    const tick = () => {
      let delay = 65;
      if (phase === 'delete') {
        c -= 1;
        delay = 34;
        if (c <= 0) {
          c = 0;
          r = (r + 1) % roles.length;
          phase = 'type';
        }
      } else {
        c += 1;
        if (c >= roles[r].length) {
          phase = 'delete';
          delay = 2400;
        }
      }
      setText(roles[r].slice(0, c));
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 2400);
    return () => clearTimeout(timer);
  }, [roles]);
  return text;
};

const socials = [
  { href: profile.socials.github, label: 'GitHub', Icon: GithubIcon },
  { href: profile.socials.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: profile.socials.itch, label: 'itch.io', Icon: ItchIcon },
];

const Hero = () => {
  const { unlock, addScore } = useArcade();
  const [mode, setMode] = useState('featured');
  const role = useTypedRoles(profile.roles);

  const exploreWork = () => {
    sfx.coin();
    addScore(10);
    unlock('COIN_OP');
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const playCabinet = () => {
    sfx.click();
    setMode((cur) => (cur === 'play' ? 'cli' : 'play'));
    if (window.innerWidth < 1024) {
      document.getElementById('cabinet')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__rail">
          <span>UNIT 00 // PORTFOLIO DECK</span>
          <span>RAWALPINDI, PK · 33.5651° N</span>
          <span className="hero__avail">
            <i aria-hidden="true" /> OPEN TO ROLES
          </span>
        </div>

        <div className="hero__grid">
          <div className="hero__intro">
            <h1 id="hero-title" className="hero__title fade-up">
              Muhammad
              <br />
              <span className="hero__title-accent">Raffay Asif.</span>
            </h1>

            <div className="hero__role-banner fade-up delay-1">
              <p className="hero__role-primary">{profile.role}</p>
              <p className="hero__role-live" aria-label={profile.roles.join(', ')}>
                <span className="hero__role-prefix" aria-hidden="true">
                  ▸
                </span>
                <span aria-hidden="true">{role}</span>
                <i className="type-caret" aria-hidden="true" />
              </p>
            </div>

            <p className="hero__lead fade-up delay-2">
              Computer Games Development student at Air University, Islamabad. I build stylized games in{' '}
              <strong>Unity 6</strong>, <strong>Unreal Engine 5</strong>, and <strong>Godot 4</strong>, offline-first AI
              tools that run locally on consumer hardware, and full-stack web platforms.
            </p>

            <div className="hero__actions fade-up delay-2">
              <button
                type="button"
                className="arcade-btn arcade-btn--primary"
                onClick={exploreWork}
                onMouseEnter={sfx.hover}
              >
                Selected Work [{String(projects.length).padStart(2, '0')}] <ArrowDownRight size={16} />
              </button>
              <button
                type="button"
                className="arcade-btn"
                onClick={playCabinet}
                onMouseEnter={sfx.hover}
              >
                <Gamepad2 size={16} /> {mode === 'play' ? 'Open Terminal' : 'Play Mini-Game'}
              </button>
            </div>

            <dl className="spec-strip fade-up delay-3">
              <div>
                <dt>ENGINES</dt>
                <dd>Unity 6 · UE5 · Godot 4.8</dd>
              </div>
              <div>
                <dt>AI &amp; WEB</dt>
                <dd>Python · PyTorch · React · SQL</dd>
              </div>
              <div>
                <dt>DEGREE</dt>
                <dd>BS Games Dev — Air Univ.</dd>
              </div>
              <div>
                <dt>LATEST SHIP</dt>
                <dd>Riko AI v1.2.0 (Local LLM)</dd>
              </div>
            </dl>

            <div className="hero__socials fade-up delay-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  onMouseEnter={sfx.hover}
                >
                  <Icon size={14} />
                  <span>{label}</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          <div className="hero__cabinet fade-up delay-2">
            <ArcadeCabinet mode={mode} onModeChange={setMode} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
