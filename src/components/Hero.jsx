import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Monitor } from 'lucide-react';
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

  const scrollToMonitor = () => {
    sfx.click();
    document.getElementById('monitor-stage')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero__centered">
            <p className="hero__status fade-up">
              <span className="hero__status-dot" aria-hidden="true" />
              <span>{profile.location}</span>
              <span aria-hidden="true">·</span>
              <span>Open to opportunities</span>
            </p>

            <h1 id="hero-title" className="hero__title fade-up delay-1">
              Muhammad <span className="hero__title-accent">Raffay Asif.</span>
            </h1>

            <div className="hero__role-line fade-up delay-1">
              <span className="hero__role-main">{profile.role}</span>
              <span className="hero__role-sep" aria-hidden="true">
                /
              </span>
              <span className="hero__role-live" aria-label={profile.roles.join(', ')}>
                <span aria-hidden="true">{role}</span>
                <i className="type-caret" aria-hidden="true" />
              </span>
            </div>

            <p className="hero__lead fade-up delay-2">
              Studying Computer Games Development at Air University, Islamabad. I build stylized games in{' '}
              <strong>Unity</strong>, <strong>Unreal Engine 5</strong>, and <strong>Godot 4</strong>, offline-first AI
              tools, and full-stack web platforms.
            </p>

            <div className="hero__actions fade-up delay-2">
              <button
                type="button"
                className="arcade-btn arcade-btn--primary"
                onClick={exploreWork}
                onMouseEnter={sfx.hover}
              >
                Explore Work [{String(projects.length).padStart(2, '0')}] <ArrowDownRight size={16} />
              </button>
              <button type="button" className="arcade-btn" onClick={scrollToMonitor} onMouseEnter={sfx.hover}>
                <Monitor size={16} /> Interactive Monitor
              </button>
            </div>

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

            <dl className="spec-strip spec-strip--wide fade-up delay-3">
              <div>
                <dt>ENGINES</dt>
                <dd>Unity 6 · UE5 · Godot 4.8</dd>
              </div>
              <div>
                <dt>AI &amp; WEB</dt>
                <dd>Python · PyTorch · Next.js · React</dd>
              </div>
              <div>
                <dt>EDUCATION</dt>
                <dd>BS Games Dev — Air University</dd>
              </div>
              <div>
                <dt>LATEST RELEASE</dt>
                <dd>Riko AI v1.2.0 (Local LLM)</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="monitor-section" id="monitor-stage" aria-labelledby="monitor-title">
        <div className="container">
          <div className="monitor-section__head">
            <h2 id="monitor-title" className="monitor-section__title">
              Interactive Monitor
            </h2>
            <p className="monitor-section__lead">
              Flip through featured releases, play a quick retro mini-game, or try the built-in terminal.
            </p>
          </div>

          <div className="monitor-section__unit">
            <ArcadeCabinet mode={mode} onModeChange={setMode} />
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
