import { useEffect } from 'react';
import { Trophy, X, Lock } from 'lucide-react';
import { useArcade } from '../context/arcade';
import { achievements } from '../data/achievements';

export const AchievementToasts = () => {
  const { toasts, dismissToast } = useArcade();
  return (
    <div className="toasts" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <button key={t.key} type="button" className="toast" onClick={() => dismissToast(t.key)}>
          <span className="toast__icon">
            <Trophy size={16} />
          </span>
          <span className="toast__body">
            <span className="toast__label">MILESTONE UNLOCKED</span>
            <span className="toast__title">{t.title}</span>
          </span>
          <span className="toast__pts">+{t.points}</span>
        </button>
      ))}
    </div>
  );
};

export const TrophyModal = () => {
  const { trophyOpen, setTrophyOpen, unlocked, score, highScore, resetProgress } = useArcade();

  useEffect(() => {
    if (!trophyOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setTrophyOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [trophyOpen, setTrophyOpen]);

  if (!trophyOpen) return null;
  const pct = Math.round((unlocked.length / achievements.length) * 100);

  return (
    <div className="modal-backdrop" onClick={() => setTrophyOpen(false)}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trophy-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <h2 id="trophy-title">SESSION LOG // MILESTONES</h2>
          <button type="button" className="icon-key" onClick={() => setTrophyOpen(false)} aria-label="Close" autoFocus>
            <X size={15} />
          </button>
        </div>

        <div className="modal__stats">
          <div>
            <span>TOTAL PTS</span>
            <b>{String(score).padStart(5, '0')}</b>
          </div>
          <div>
            <span>MINI-GAME HI</span>
            <b>{String(highScore).padStart(4, '0')}</b>
          </div>
          <div>
            <span>COMPLETED</span>
            <b>
              {unlocked.length}/{achievements.length}
            </b>
          </div>
        </div>

        <div className="xp-bar" aria-label={`${pct}% complete`}>
          {Array.from({ length: 12 }).map((_, i) => (
            <i key={i} className={i < Math.round((pct / 100) * 12) ? 'is-on' : ''} />
          ))}
        </div>

        <ul className="trophy-list">
          {achievements.map((a) => {
            const got = unlocked.includes(a.id);
            return (
              <li key={a.id} className={got ? 'is-unlocked' : ''}>
                <span className="trophy-list__icon">{got ? <Trophy size={15} /> : <Lock size={13} />}</span>
                <span className="trophy-list__text">
                  <b>{a.title}</b>
                  <small>{got ? 'Completed' : a.hint}</small>
                </span>
                <span className="trophy-list__pts">+{a.points}</span>
              </li>
            );
          })}
        </ul>

        <button type="button" className="text-btn" onClick={resetProgress}>
          Reset session counters
        </button>
      </div>
    </div>
  );
};
