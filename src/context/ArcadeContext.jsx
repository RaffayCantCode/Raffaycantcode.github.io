import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArcadeContext } from './arcade';
import { achievementById } from '../data/achievements';
import { setSoundEnabled, sfx } from '../utils/soundEngine';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(`arcade:${key}`);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

const usePersisted = (key, fallback) => {
  const [value, setValue] = useState(() => read(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(`arcade:${key}`, JSON.stringify(value));
    } catch {
      /* storage may be unavailable */
    }
  }, [key, value]);
  return [value, setValue];
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const validTheme = (t) => (t === 'field' || t === 'carbon' ? t : 'carbon');

export const ArcadeProvider = ({ children }) => {
  const [rawTheme, setTheme] = usePersisted('finish', 'carbon');
  const theme = validTheme(rawTheme);
  const [crtEnabled, setCrtEnabled] = usePersisted('crt', !prefersReducedMotion());
  const [sfxEnabled, setSfxEnabled] = usePersisted('sfx', false);
  const [score, setScore] = usePersisted('score', 0);
  const [highScore, setHighScore] = usePersisted('highscore', 0);
  const [unlocked, setUnlocked] = usePersisted('achievements', []);
  const [toasts, setToasts] = useState([]);
  const [trophyOpen, setTrophyOpen] = useState(false);
  const unlockedRef = useRef(unlocked);
  unlockedRef.current = unlocked;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('crt-on', crtEnabled);
  }, [crtEnabled]);

  useEffect(() => {
    setSoundEnabled(sfxEnabled);
  }, [sfxEnabled]);

  const addScore = useCallback((n) => setScore((s) => Math.min(999999, s + n)), [setScore]);

  const dismissToast = useCallback((key) => setToasts((t) => t.filter((x) => x.key !== key)), []);

  const unlock = useCallback(
    (id) => {
      if (unlockedRef.current.includes(id)) return;
      const a = achievementById[id];
      if (!a) return;
      unlockedRef.current = [...unlockedRef.current, id];
      setUnlocked((u) => (u.includes(id) ? u : [...u, id]));
      addScore(a.points);
      sfx.achievement();
      const key = `${id}-${Date.now()}`;
      setToasts((t) => [...t, { key, ...a }]);
      setTimeout(() => dismissToast(key), 3800);
    },
    [addScore, dismissToast, setUnlocked]
  );

  const cycleTheme = useCallback(() => {
    setTheme((cur) => (validTheme(cur) === 'carbon' ? 'field' : 'carbon'));
    sfx.click();
  }, [setTheme]);

  const reportGameScore = useCallback(
    (points) => {
      setHighScore((h) => Math.max(h, points));
      if (points >= 50) unlock('ARCADE_PRO');
    },
    [setHighScore, unlock]
  );

  const resetProgress = useCallback(() => {
    setScore(0);
    setUnlocked([]);
    unlockedRef.current = [];
    setHighScore(0);
  }, [setScore, setUnlocked, setHighScore]);

  // Global Konami code listener
  useEffect(() => {
    let pos = 0;
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[pos]) {
        pos += 1;
        if (pos === KONAMI.length) {
          pos = 0;
          unlock('KONAMI_LEGEND');
          document.documentElement.classList.add('konami');
          setTimeout(() => document.documentElement.classList.remove('konami'), 2400);
        }
      } else {
        pos = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [unlock]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      cycleTheme,
      crtEnabled,
      toggleCrt: () => {
        setCrtEnabled((v) => !v);
        sfx.click();
      },
      sfxEnabled,
      toggleSfx: () => {
        setSfxEnabled((v) => {
          const next = !v;
          setSoundEnabled(next);
          if (next) sfx.coin();
          return next;
        });
      },
      score,
      addScore,
      highScore,
      reportGameScore,
      unlocked,
      unlock,
      toasts,
      dismissToast,
      trophyOpen,
      setTrophyOpen,
      resetProgress,
    }),
    [
      theme,
      setTheme,
      cycleTheme,
      crtEnabled,
      setCrtEnabled,
      sfxEnabled,
      setSfxEnabled,
      score,
      addScore,
      highScore,
      reportGameScore,
      unlocked,
      unlock,
      toasts,
      dismissToast,
      trophyOpen,
      resetProgress,
    ]
  );

  return <ArcadeContext.Provider value={value}>{children}</ArcadeContext.Provider>;
};
