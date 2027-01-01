import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const normalize = (g) => (typeof g === 'string' ? { src: g, caption: '' } : g);

const LightboxModal = ({ images, index, onClose, onChange, title, pixel = false }) => {
  const items = images.map(normalize);
  const current = items[index];
  const touch = useRef(null);

  const go = (d) => onChange((index + d + items.length) % items.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, items.length, onClose, onChange]);

  const onTouchStart = (e) => {
    touch.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touch.current === null || items.length < 2) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
        <img
          src={current.src}
          alt={current.caption || `${title} screenshot ${index + 1}`}
          className={pixel ? 'is-pixel' : ''}
        />
        {current.caption && <figcaption>{current.caption}</figcaption>}
      </figure>
      <button type="button" className="lightbox__close icon-key" aria-label="Close" onClick={onClose} autoFocus>
        <X size={20} />
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev icon-key"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next icon-key"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
          >
            <ChevronRight size={22} />
          </button>
          <span className="lightbox__count">
            {index + 1} / {items.length}
          </span>
        </>
      )}
    </div>
  );
};

export default LightboxModal;
