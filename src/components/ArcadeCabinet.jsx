import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects, cartridgeTypes } from '../data/projects';
import { sfx } from '../utils/soundEngine';
import MiniGame from './MiniGame';
import RetroTerminal from './RetroTerminal';

const featured = projects.filter((p) => p.featured);

const MODES = [
  { id: 'featured', ch: '01', label: 'SHOWCASE' },
  { id: 'play', ch: '02', label: 'MINI-GAME' },
  { id: 'cli', ch: '03', label: 'TERMINAL' },
];

const FeaturedScreen = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const p = featured[i];
  const cart = cartridgeTypes[p.category];

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % featured.length), 7500);
    return () => clearInterval(t);
  }, [paused]);

  const go = (d) => {
    sfx.click();
    setI((n) => (n + d + featured.length) % featured.length);
  };

  return (
    <div
      className="featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="featured__media" key={p.id}>
        <img
          src={p.image}
          alt={`${p.title} preview`}
          className={p.pixelArt ? 'is-pixel' : ''}
          loading="eager"
        />
        <div className="featured__osd">
          <span className="featured__osd-tag">{cart.code}</span>
          <div className="featured__osd-right">
            {p.inDevelopment && (
              <span className="featured__osd-present" title="Currently in active development">
                <i className="present-dot" aria-hidden="true" /> PRESENT
              </span>
            )}
            {p.isNew && <span className="featured__osd-new">NEW · v1.2.0</span>}
          </div>
        </div>
      </div>

      <div className="featured__bar">
        <div className="featured__head">
          <span className="featured__idx">
            {String(i + 1).padStart(2, '0')}/{String(featured.length).padStart(2, '0')}
          </span>
          {p.logo && <img src={p.logo} alt="" className="featured__logo is-pixel" />}
          <div className="featured__meta">
            <p className="featured__title">{p.title}</p>
            <p className="featured__type">{p.type}</p>
          </div>
        </div>

        <div className="featured__controls">
          <button type="button" className="pvm-key" onClick={() => go(-1)} aria-label="Previous featured project">
            <ChevronLeft size={15} />
          </button>
          <button type="button" className="pvm-key" onClick={() => go(1)} aria-label="Next featured project">
            <ChevronRight size={15} />
          </button>
          <Link to={`/project/${p.id}`} className="pvm-key pvm-key--accent" onClick={() => sfx.load()}>
            <span>INSPECT</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
};

const ArcadeCabinet = ({ mode, onModeChange }) => {
  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];
  return (
    <div className="cabinet" id="cabinet">
      <div className="cabinet__plate">
        <span className="screw" aria-hidden="true" />
        <span className="cabinet__model">PVM-14 // INTERACTIVE MONITOR</span>
        <span className="cabinet__vents" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="cabinet__ch">
          CH.{activeMode.ch} · {activeMode.label}
        </span>
        <span className="screw" aria-hidden="true" />
      </div>

      <div className="cabinet__bezel">
        <div className="crt-screen">
          <div className="crt-screen__content">
            {mode === 'featured' && <FeaturedScreen />}
            {mode === 'play' && <MiniGame active />}
            {mode === 'cli' && <RetroTerminal onSwitchMode={onModeChange} />}
          </div>
        </div>
      </div>

      <div className="cabinet__deck" role="tablist" aria-label="Monitor channel">
        {MODES.map(({ id, ch, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            className={`deck-btn ${mode === id ? 'is-active' : ''}`}
            onClick={() => {
              sfx.click();
              onModeChange(id);
            }}
            onMouseEnter={sfx.hover}
          >
            <span className="deck-btn__led" aria-hidden="true" />
            <span className="deck-btn__ch">{ch}</span>
            <span className="deck-btn__label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ArcadeCabinet;
