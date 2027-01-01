import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useArcade } from '../context/arcade';
import { sfx } from '../utils/soundEngine';

// Logical resolution — scaled up crisply via CSS (image-rendering: pixelated)
const W = 320;
const H = 200;
const PADDLE_W = 46;
const PADDLE_H = 8;
const GOOD = ['C#', 'C++', 'AI', 'JS', 'PY', 'GD', 'UE5', 'SQL', 'API', 'GPU'];

const readColors = (el) => {
  const s = getComputedStyle(el);
  const v = (name, fb) => s.getPropertyValue(name).trim() || fb;
  return {
    bg: v('--bg-screen', '#0c0c0b'),
    grid: 'rgba(237, 232, 223, 0.05)',
    primary: v('--screen-accent', '#ff6b35'),
    secondary: v('--screen-cyan', '#5ce0a8'),
    tertiary: v('--screen-bad', '#ff5436'),
    ink: v('--unit-ink', '#ede8df'),
    muted: v('--unit-muted', '#969086'),
  };
};

const MiniGame = ({ active }) => {
  const { reportGameScore, highScore, addScore, theme } = useArcade();
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | playing | paused | over
  const [hud, setHud] = useState({ score: 0, lives: 3 });
  const statusRef = useRef('idle');
  const game = useRef(null);
  const input = useRef({ left: false, right: false, pointerX: null });

  const setStat = (s) => {
    statusRef.current = s;
    setStatus(s);
  };

  const reset = () => {
    game.current = {
      x: W / 2 - PADDLE_W / 2,
      items: [],
      particles: [],
      spawn: 0,
      t: 0,
      score: 0,
      lives: 3,
      flash: 0,
      crossed50: false,
      colors: readColors(wrapRef.current || document.documentElement),
    };
    setHud({ score: 0, lives: 3 });
  };

  const start = useCallback(() => {
    if (statusRef.current === 'paused') {
      setStat('playing');
      return;
    }
    reset();
    sfx.coin();
    setStat('playing');
  }, []);

  const togglePause = useCallback(() => {
    if (statusRef.current === 'playing') setStat('paused');
    else if (statusRef.current === 'paused') setStat('playing');
  }, []);

  // Draw one frame
  const draw = useCallback((ctx, g, time) => {
    const c = g.colors;
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, W, H);

    // scrolling retro grid
    ctx.strokeStyle = c.grid;
    ctx.lineWidth = 1;
    const off = (time / 40) % 16;
    for (let y = -16 + off; y < H; y += 16) {
      ctx.beginPath();
      ctx.moveTo(0, Math.round(y) + 0.5);
      ctx.lineTo(W, Math.round(y) + 0.5);
      ctx.stroke();
    }
    for (let x = 0; x < W; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, H);
      ctx.stroke();
    }

    // items
    ctx.font = '700 8px "Silkscreen", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    g.items.forEach((it) => {
      if (it.bug) {
        ctx.fillStyle = c.tertiary;
        ctx.fillRect(it.x - 9, it.y - 6, 18, 12);
        ctx.fillRect(it.x - 12, it.y - 3, 3, 2);
        ctx.fillRect(it.x + 9, it.y - 3, 3, 2);
        ctx.fillRect(it.x - 12, it.y + 2, 3, 2);
        ctx.fillRect(it.x + 9, it.y + 2, 3, 2);
        ctx.fillStyle = c.bg;
        ctx.fillRect(it.x - 5, it.y - 3, 3, 3);
        ctx.fillRect(it.x + 2, it.y - 3, 3, 3);
      } else {
        const w = Math.max(20, it.label.length * 7 + 8);
        ctx.fillStyle = c.secondary;
        ctx.fillRect(it.x - w / 2, it.y - 7, w, 14);
        ctx.fillStyle = c.bg;
        ctx.fillText(it.label, it.x, it.y + 1);
      }
    });

    // particles
    g.particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2);
    });
    ctx.globalAlpha = 1;

    // paddle (little pixel ship)
    const px = Math.round(g.x);
    const py = H - 16;
    ctx.fillStyle = g.flash > 0 && Math.floor(time / 60) % 2 ? c.tertiary : c.primary;
    ctx.fillRect(px, py, PADDLE_W, PADDLE_H);
    ctx.fillRect(px + 6, py - 3, PADDLE_W - 12, 3);
    ctx.fillRect(px + PADDLE_W / 2 - 3, py - 6, 6, 3);
  }, []);

  // Main loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let raf;
    let last = performance.now();
    if (!game.current) reset();

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const g = game.current;

      if (statusRef.current === 'playing') {
        g.t += dt;
        const speed = 1 + g.t / 30; // ramps difficulty
        const inp = input.current;

        // movement
        if (inp.pointerX !== null) {
          const target = inp.pointerX - PADDLE_W / 2;
          g.x += (target - g.x) * Math.min(1, dt * 14);
        }
        if (inp.left) g.x -= 210 * dt;
        if (inp.right) g.x += 210 * dt;
        g.x = Math.max(0, Math.min(W - PADDLE_W, g.x));

        // spawn
        g.spawn -= dt;
        if (g.spawn <= 0) {
          const bug = Math.random() < Math.min(0.45, 0.22 + g.t / 120);
          g.items.push({
            x: 16 + Math.random() * (W - 32),
            y: -10,
            vy: (38 + Math.random() * 30) * speed,
            bug,
            label: GOOD[Math.floor(Math.random() * GOOD.length)],
          });
          g.spawn = Math.max(0.32, 0.9 - g.t / 80);
        }

        // update items
        const py = H - 16;
        g.items = g.items.filter((it) => {
          it.y += it.vy * dt;
          const hit = it.y + 7 >= py - 6 && it.y - 7 <= py + PADDLE_H && it.x >= g.x - 8 && it.x <= g.x + PADDLE_W + 8;
          if (hit) {
            const color = it.bug ? g.colors.tertiary : g.colors.secondary;
            for (let i = 0; i < 10; i += 1) {
              g.particles.push({
                x: it.x,
                y: it.y,
                vx: (Math.random() - 0.5) * 120,
                vy: -Math.random() * 90,
                life: 1,
                color,
              });
            }
            if (it.bug) {
              g.lives -= 1;
              g.flash = 0.6;
              sfx.hurt();
            } else {
              g.score += 5;
              sfx.hit();
              if (!g.crossed50 && g.score >= 50) {
                g.crossed50 = true;
                reportGameScore(g.score);
              }
            }
            setHud({ score: g.score, lives: g.lives });
            return false;
          }
          return it.y < H + 12;
        });

        g.particles = g.particles.filter((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 220 * dt;
          p.life -= dt * 1.6;
          return p.life > 0;
        });
        g.flash = Math.max(0, g.flash - dt);

        if (g.lives <= 0) {
          sfx.gameOver();
          reportGameScore(g.score);
          addScore(g.score);
          setStat('over');
        }
      }

      draw(ctx, g, now);
      raf = requestAnimationFrame(loop);
    };

    if (active) raf = requestAnimationFrame(loop);
    else draw(ctx, game.current, 0);
    return () => cancelAnimationFrame(raf);
  }, [active, draw, reportGameScore, addScore]);

  // Re-read palette when the theme changes
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (game.current) game.current.colors = readColors(wrapRef.current || document.documentElement);
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  // Pause when hidden / tab switches
  useEffect(() => {
    if (!active && statusRef.current === 'playing') setStat('paused');
  }, [active]);

  // Keyboard (only while the cabinet is in PLAY mode)
  useEffect(() => {
    if (!active) return undefined;
    const down = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key;
      const playing = statusRef.current === 'playing';
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') {
        input.current.left = true;
        input.current.pointerX = null;
        if (playing) e.preventDefault();
      } else if (k === 'ArrowRight' || k === 'd' || k === 'D') {
        input.current.right = true;
        input.current.pointerX = null;
        if (playing) e.preventDefault();
      } else if (k === ' ' || k === 'Enter') {
        // only capture if focus is inside the game
        if (!wrapRef.current?.contains(document.activeElement)) return;
        e.preventDefault();
        if (statusRef.current === 'playing') togglePause();
        else start();
      } else if ((k === 'p' || k === 'P' || k === 'Escape') && statusRef.current !== 'idle') {
        togglePause();
      }
    };
    const up = (e) => {
      const k = e.key;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') input.current.left = false;
      if (k === 'ArrowRight' || k === 'd' || k === 'D') input.current.right = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [active, start, togglePause]);

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' && e.buttons === 0 && e.type !== 'pointerdown') return;
    const rect = canvasRef.current.getBoundingClientRect();
    input.current.pointerX = ((e.clientX - rect.left) / rect.width) * W;
  };

  const hold = (dir, value) => (e) => {
    e.preventDefault();
    input.current[dir] = value;
    input.current.pointerX = null;
    if (value) sfx.click();
  };

  return (
    <div className="minigame" ref={wrapRef}>
      <div className="minigame__hud" aria-live="polite">
        <span>
          SCORE <b>{String(hud.score).padStart(4, '0')}</b>
        </span>
        <span>
          HI <b>{String(Math.max(highScore, hud.score)).padStart(4, '0')}</b>
        </span>
        <span className="minigame__lives" aria-label={`${hud.lives} lives`}>
          {[0, 1, 2].map((i) => (
            <i key={i} className={i < hud.lives ? 'is-on' : ''} />
          ))}
        </span>
      </div>

      <div className="minigame__stage">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="minigame__canvas"
          tabIndex={0}
          aria-label="Token Catch mini-game. Catch tech tokens, dodge red bugs. Use arrow keys or A and D to move, Space to start or pause."
          onPointerMove={onPointerMove}
          onPointerDown={onPointerMove}
          onPointerLeave={() => {
            input.current.pointerX = null;
          }}
        />
        {status !== 'playing' && (
          <div className="minigame__overlay">
            {status === 'idle' && (
              <>
                <p className="minigame__title">TOKEN CATCH</p>
                <p className="minigame__sub">Catch tech tokens · dodge the bugs</p>
              </>
            )}
            {status === 'paused' && <p className="minigame__title">PAUSED</p>}
            {status === 'over' && (
              <>
                <p className="minigame__title minigame__title--bad">GAME OVER</p>
                <p className="minigame__sub">
                  You scored {hud.score} — {hud.score >= 50 ? 'certified bug squasher!' : 'reach 50 for a trophy'}
                </p>
              </>
            )}
            <button type="button" className="arcade-btn arcade-btn--primary arcade-btn--sm" onClick={start}>
              {status === 'over' ? <RotateCcw size={14} /> : <Play size={14} />}
              {status === 'over' ? 'RETRY' : status === 'paused' ? 'RESUME' : 'PRESS START'}
            </button>
            <p className="minigame__keys">
              <kbd>←</kbd>
              <kbd>→</kbd> / <kbd>A</kbd>
              <kbd>D</kbd> move · <kbd>Space</kbd> start/pause
            </p>
          </div>
        )}
      </div>

      <div className="minigame__controls">
        <button
          type="button"
          className="pad-btn"
          aria-label="Move left"
          onPointerDown={hold('left', true)}
          onPointerUp={hold('left', false)}
          onPointerLeave={hold('left', false)}
          onPointerCancel={hold('left', false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="pad-btn pad-btn--round"
          aria-label={status === 'playing' ? 'Pause' : 'Start'}
          onClick={status === 'playing' ? togglePause : start}
        >
          {status === 'playing' ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button
          type="button"
          className="pad-btn"
          aria-label="Move right"
          onPointerDown={hold('right', true)}
          onPointerUp={hold('right', false)}
          onPointerLeave={hold('right', false)}
          onPointerCancel={hold('right', false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
};

export default MiniGame;
