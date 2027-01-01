// Tiny zero-dependency Web Audio chiptune synth.
// Sounds are generated on the fly — no audio files to download.

let ctx = null;
let enabled = false;
let lastHover = 0;

const getCtx = () => {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
};

export const setSoundEnabled = (value) => {
  enabled = value;
  if (value) getCtx();
};

const tone = (freq, { start = 0, duration = 0.08, type = 'square', volume = 0.06, slideTo } = {}) => {
  const ac = getCtx();
  if (!ac) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
  gain.gain.setValueAtTime(volume, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
};

const play = (fn) => {
  if (!enabled) return;
  try {
    fn();
  } catch {
    /* audio is a nice-to-have */
  }
};

export const sfx = {
  hover: () =>
    play(() => {
      const now = Date.now();
      if (now - lastHover < 60) return;
      lastHover = now;
      tone(1320, { duration: 0.025, volume: 0.02 });
    }),
  click: () => play(() => tone(660, { duration: 0.05, volume: 0.05, slideTo: 990 })),
  coin: () =>
    play(() => {
      tone(988, { duration: 0.08, volume: 0.06 });
      tone(1319, { start: 0.08, duration: 0.28, volume: 0.06 });
    }),
  load: () =>
    play(() => {
      [392, 523, 659, 784].forEach((f, i) => tone(f, { start: i * 0.055, duration: 0.07, volume: 0.045 }));
    }),
  achievement: () =>
    play(() => {
      [523, 659, 784, 1047].forEach((f, i) =>
        tone(f, { start: i * 0.09, duration: i === 3 ? 0.3 : 0.09, volume: 0.055, type: 'triangle' })
      );
    }),
  hit: () => play(() => tone(880, { duration: 0.06, volume: 0.05, slideTo: 1760 })),
  hurt: () => play(() => tone(220, { duration: 0.16, volume: 0.07, type: 'sawtooth', slideTo: 80 })),
  gameOver: () =>
    play(() => {
      [392, 330, 262, 196].forEach((f, i) => tone(f, { start: i * 0.14, duration: 0.14, volume: 0.06 }));
    }),
  type: () => play(() => tone(1800 + Math.random() * 400, { duration: 0.015, volume: 0.015 })),
};
