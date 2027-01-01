import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Volume2, VolumeX, Sun, Moon, Tv, Trophy } from 'lucide-react';
import { profile } from '../data/profile';
import { achievements, themes } from '../data/achievements';
import { useArcade } from '../context/arcade';
import { sfx } from '../utils/soundEngine';

const sections = [
  { id: 'projects', num: '01', label: 'Work' },
  { id: 'experience', num: '02', label: 'Experience' },
  { id: 'skills', num: '03', label: 'Skills' },
  { id: 'contact', num: '04', label: 'Contact' },
];

const HudControls = ({ compact = false }) => {
  const { theme, cycleTheme, crtEnabled, toggleCrt, sfxEnabled, toggleSfx } = useArcade();
  const activeTheme = themes.find((t) => t.id === theme) || themes[0];
  const isDark = activeTheme.mode === 'dark';

  return (
    <div className={`hud-controls ${compact ? 'hud-controls--compact' : ''}`}>
      <button
        type="button"
        className="hud-pill"
        onClick={cycleTheme}
        aria-label={`Theme: ${activeTheme.label}. Switch to ${isDark ? 'Field Putty (Light)' : 'Matte Carbon (Dark)'}`}
        title={`Switch theme (current: ${activeTheme.label})`}
      >
        {isDark ? <Moon size={14} /> : <Sun size={14} />}
        <span>{compact ? activeTheme.label : activeTheme.short}</span>
      </button>

      <button
        type="button"
        className={`hud-pill hud-pill--icon ${crtEnabled ? 'is-on' : ''}`}
        onClick={toggleCrt}
        aria-pressed={crtEnabled}
        aria-label="Toggle subtle scanlines"
        title={`Scanlines: ${crtEnabled ? 'On' : 'Off'}`}
      >
        <Tv size={14} />
        {compact && <span>CRT</span>}
      </button>

      <button
        type="button"
        className={`hud-pill hud-pill--icon ${sfxEnabled ? 'is-on' : ''}`}
        onClick={toggleSfx}
        aria-pressed={sfxEnabled}
        aria-label="Toggle sound effects"
        title={`Sound effects: ${sfxEnabled ? 'On' : 'Off'}`}
      >
        {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
        {compact && <span>SFX</span>}
      </button>
    </div>
  );
};

const Navbar = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const { score, unlocked, setTrophyOpen, unlock } = useArcade();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const taps = useRef({ n: 0, t: 0 });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!isHome) {
      setActive(pathname.startsWith('/project') ? 'projects' : '');
      return undefined;
    }
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  const onBrandClick = () => {
    const now = Date.now();
    taps.current.n = now - taps.current.t < 600 ? taps.current.n + 1 : 1;
    taps.current.t = now;
    if (taps.current.n >= 5) {
      taps.current.n = 0;
      unlock('KONAMI_LEGEND');
      document.documentElement.classList.add('konami');
      setTimeout(() => document.documentElement.classList.remove('konami'), 2400);
    }
  };

  const href = (id) => (isHome ? `#${id}` : `/#${id}`);
  const renderLink = (s, className) => {
    const inner = (
      <>
        <span className="nav__num">{s.num}</span>
        <span>{s.label}</span>
      </>
    );
    return isHome ? (
      <a
        key={s.id}
        href={href(s.id)}
        className={className}
        onClick={() => {
          sfx.click();
          setOpen(false);
        }}
        onMouseEnter={sfx.hover}
      >
        {inner}
      </a>
    ) : (
      <Link
        key={s.id}
        to={href(s.id)}
        className={className}
        onClick={() => {
          sfx.click();
          setOpen(false);
        }}
        onMouseEnter={sfx.hover}
      >
        {inner}
      </Link>
    );
  };

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label={`${profile.shortName} — home`} onClick={onBrandClick}>
          <span className="nav__mark" aria-hidden="true" />
          <span className="nav__name">{profile.shortName}</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {sections.map((s) => renderLink(s, `nav__link ${active === s.id ? 'is-active' : ''}`))}
        </nav>

        <div className="nav__right">
          <button
            type="button"
            className="hud-pill hud-pill--trophy"
            onClick={() => {
              sfx.click();
              setTrophyOpen(true);
            }}
            aria-label={`Score ${score}. ${unlocked.length} of ${achievements.length} milestones unlocked`}
            title={`Milestones (${unlocked.length}/${achievements.length}) · ${score} pts`}
          >
            <Trophy size={13} />
            <span>
              {unlocked.length}/{achievements.length}
            </span>
          </button>

          <div className="nav__hud-desktop">
            <HudControls />
          </div>

          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => {
              sfx.click();
              setOpen((o) => !o);
            }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className="nav__mobile" aria-hidden={!open} inert={!open}>
        <div className="nav__mobile-links">
          {sections.map((s) => renderLink(s, active === s.id ? 'is-active' : undefined))}
        </div>
        <div className="nav__mobile-controls">
          <p className="nav__mobile-sub">PREFERENCES</p>
          <HudControls compact />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
