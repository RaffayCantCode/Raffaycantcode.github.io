import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useArcade } from '../context/arcade';
import { profile, skills } from '../data/profile';
import { projects, categoryLabels } from '../data/projects';
import { achievements } from '../data/achievements';
import { sfx } from '../utils/soundEngine';

const PROMPT = 'raffay@pvm:~$';
const QUICK = ['help', 'about', 'projects', 'riko', 'skills', 'play', 'contact', 'sudo hire'];

const banner = [
  { t: 'sys', v: 'PVM-14 SHELL v2.7 — M. Raffay Asif [PK]' },
  { t: 'sys', v: "Type 'help' or select a command below." },
];

const RetroTerminal = ({ onSwitchMode }) => {
  const navigate = useNavigate();
  const { unlock, cycleTheme, unlocked, addScore } = useArcade();
  const [lines, setLines] = useState(banner);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const outRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = outRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const print = (...out) => setLines((l) => [...l, ...out]);

  const run = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    sfx.click();
    unlock('TERMINAL_HACKER');
    setHistory((h) => [cmd, ...h].slice(0, 30));
    setHIndex(-1);
    const echo = { t: 'cmd', v: cmd };
    const [name, ...args] = cmd.toLowerCase().split(/\s+/);
    const arg = args.join(' ');

    switch (name) {
      case 'help':
        print(
          echo,
          { t: 'out', v: 'Available commands:' },
          { t: 'out', v: '  about        who is this guy?' },
          { t: 'out', v: '  projects     list every cartridge' },
          { t: 'out', v: '  open <id>    load a project (e.g. open riko-ai)' },
          { t: 'out', v: '  riko         meet the newest release' },
          { t: 'out', v: '  skills       show the loadout' },
          { t: 'out', v: '  play         launch the mini-game' },
          { t: 'out', v: '  theme        cycle phosphor theme' },
          { t: 'out', v: '  trophies     achievement progress' },
          { t: 'out', v: '  contact      how to reach me' },
          { t: 'out', v: '  clear        wipe the screen' }
        );
        break;
      case 'about':
      case 'whoami':
        print(
          echo,
          { t: 'hi', v: profile.name },
          { t: 'out', v: profile.tagline },
          { t: 'out', v: `${profile.education.degree} @ ${profile.education.school}` },
          { t: 'out', v: `Based in ${profile.location}. Unity 6 · Unreal 5 · Godot 4 · React · Python.` }
        );
        break;
      case 'ls':
      case 'projects':
        print(
          echo,
          ...projects.map((p) => ({
            t: 'out',
            v: `  [${p.index}] ${p.id.padEnd(22, ' ')} ${categoryLabels[p.category]}`,
          })),
          { t: 'sys', v: "Tip: 'open <id>' to load one." }
        );
        break;
      case 'open':
      case 'cd': {
        const p = projects.find((x) => x.id === arg || x.index === arg.padStart(2, '0') || x.title.toLowerCase() === arg);
        if (!p) {
          print(echo, { t: 'err', v: `No cartridge named '${arg || '?'}'. Try 'projects'.` });
        } else {
          print(echo, { t: 'hi', v: `Loading ${p.title}...` });
          sfx.load();
          setTimeout(() => navigate(`/project/${p.id}`), 450);
        }
        break;
      }
      case 'riko':
        print(
          echo,
          { t: 'hi', v: 'Riko AI — v1.2.0 (NEW)' },
          { t: 'out', v: 'A cozy 100% local AI companion in a pixel-art room.' },
          { t: 'out', v: 'Godot 4.8 · Python/FastAPI · Ollama/GGUF · SQLite RAG' },
          { t: 'sys', v: "Run 'open riko-ai' to view the full cartridge." }
        );
        break;
      case 'skills':
        print(echo, ...skills.map((g) => ({ t: 'out', v: `  ${g.title.padEnd(20, ' ')} ${g.items.slice(0, 4).join(', ')}…` })));
        break;
      case 'play':
      case 'game':
        print(echo, { t: 'hi', v: 'Booting TOKEN CATCH...' });
        setTimeout(() => onSwitchMode?.('play'), 350);
        break;
      case 'theme':
        cycleTheme();
        print(echo, { t: 'out', v: 'Phosphor theme swapped.' });
        break;
      case 'trophies':
      case 'achievements':
        print(
          echo,
          ...achievements.map((a) => ({
            t: unlocked.includes(a.id) ? 'hi' : 'out',
            v: `  ${unlocked.includes(a.id) ? '[x]' : '[ ]'} ${a.title}${unlocked.includes(a.id) ? '' : ` — ${a.hint}`}`,
          }))
        );
        break;
      case 'contact':
      case 'email':
        print(
          echo,
          { t: 'out', v: `  email    ${profile.email}` },
          { t: 'out', v: `  github   ${profile.socials.github}` },
          { t: 'out', v: `  itch     ${profile.socials.itch}` }
        );
        break;
      case 'sudo':
        if (arg.startsWith('hire')) {
          addScore(25);
          sfx.coin();
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          print(
            echo,
            { t: 'hi', v: 'Permission granted. Address copied to clipboard:' },
            { t: 'out', v: `  → ${profile.email} (+25 PTS)` }
          );
        } else {
          print(echo, { t: 'err', v: 'Nice try. Only `sudo hire` works here.' });
        }
        break;
      case 'clear':
      case 'cls':
        setLines([]);
        break;
      case 'konami':
        print(echo, { t: 'sys', v: '↑ ↑ ↓ ↓ ← → ← → B A ... somewhere on this page.' });
        break;
      default:
        print(echo, { t: 'err', v: `command not found: ${name}. Type 'help'.` });
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      run(value);
      setValue('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = Math.min(history.length - 1, hIndex + 1);
      if (history[i]) {
        setHIndex(i);
        setValue(history[i]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = hIndex - 1;
      setHIndex(Math.max(-1, i));
      setValue(i >= 0 ? history[i] : '');
    } else if (e.key.length === 1) {
      sfx.type();
    }
  };

  return (
    <div className="terminal">
      <div
        className="terminal__out"
        ref={outRef}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        role="log"
        aria-live="polite"
      >
        {lines.map((l, i) => (
          <div key={i} className={`terminal__line terminal__line--${l.t}`}>
            {l.t === 'cmd' ? (
              <>
                <span className="terminal__prompt">{PROMPT}</span> {l.v}
              </>
            ) : (
              l.v
            )}
          </div>
        ))}
        <label className="terminal__input-row">
          <span className="terminal__prompt">{PROMPT}</span>
          <input
            ref={inputRef}
            className="terminal__input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label="Terminal command"
          />
        </label>
      </div>
      <div className="terminal__chips" aria-label="Quick commands">
        {QUICK.map((q) => (
          <button key={q} type="button" className="chip" onClick={() => run(q)}>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RetroTerminal;
