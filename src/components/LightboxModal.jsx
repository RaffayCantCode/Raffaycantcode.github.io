import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const LightboxModal = ({ images, index, onClose, onChange, title }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, images.length, onClose, onChange]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title} gallery`} onClick={onClose}>
      <img src={images[index]} alt={`${title} screenshot ${index + 1}`} onClick={(e) => e.stopPropagation()} />
      <button type="button" className="lightbox__close" aria-label="Close" onClick={onClose} autoFocus>
        <X size={20} />
      </button>
      {images.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + images.length) % images.length);
            }}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % images.length);
            }}
          >
            <ChevronRight size={22} />
          </button>
          <span className="lightbox__count">
            {index + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
};

export default LightboxModal;
