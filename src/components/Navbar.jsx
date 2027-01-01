import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Volume2, VolumeX, Sun, Moon } from 'lucide-react';
import { profile } from '../data/profile';
import { achievements, themes } from '../data/achievements';
import { useArcade } from '../context/arcade';
import { sfx } from '../utils/soundEngine';

const sections = [
  { id: 'projects', num: '01', label: 'Work' },
  { id: 'experience', num: '02', label: 'Log' },
  { id: 'skills', num: '03', label: 'Stack' },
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
        className="hud-switch"
        onClick={cycleTheme}
        aria-label={`Theme: ${activeTheme.label}. Switch to ${isDark ? 'Field Putty (Light)' : 'Matte Carbon (Dark)'}`}
        title={`${activeTheme.label} — click to switch theme`}
      >
        {isDark ? <Moon size={13} /> : <Sun size={13} />}
        <span>{activeTheme.label}</span>
      </button>
      <button
        type="button"
        className={`hud-switch ${crtEnabled ? 'is-on' : ''}`}
        onClick={toggleCrt}
        aria-pressed={crtEnabled}
        aria-label="Toggle CRT scanlines"
        title="Toggle scanline overlay"
      >
        <span className="hud-switch__led" aria-hidden="true" />
        <span>CRT</span>
      </button>
      <button
        type="button"
        className={`hud-switch ${sfxEnabled ? 'is-on' : ''}`}
        onClick={toggleSfx}
        aria-pressed={sfxEnabled}
        aria-label="Toggle sound effects"
        title="Toggle mechanical & 8-bit sound effects"
      >
        {sfxEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
        <span>SFX</span>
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
          <span className="nav__name">M. RAFFAY ASIF</span>
          <span className="nav__tag">[PK]</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {sections.map((s) => renderLink(s, `nav__link ${active === s.id ? 'is-active' : ''}`))}
        </nav>

        <div className="nav__right">
          <button
            type="button"
            className="score-readout"
            onClick={() => {
              sfx.click();
              setTrophyOpen(true);
            }}
            aria-label={`Score ${score}. ${unlocked.length} of ${achievements.length} milestones unlocked. Open log`}
            title="Open arcade milestones & high score"
          >
            <span className="score-readout__pts">{String(score).padStart(4, '0')} PTS</span>
            <span className="score-readout__count">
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
        <div className="nav__mobile-head">
          <span>SYSTEM INDEX</span>
          <span>REV 2.7</span>
        </div>
        <div className="nav__mobile-links">
          {sections.map((s) => renderLink(s, active === s.id ? 'is-active' : undefined))}
        </div>
        <div className="nav__mobile-controls">
          <p className="nav__mobile-sub">HARDWARE CONTROLS</p>
          <HudControls compact />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
