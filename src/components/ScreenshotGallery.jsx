import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../i18n';
import './ScreenshotGallery.css';

const isPortrait = ({ width, height }) => height > width;

function Chevron({ flip }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d={flip ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

/* Native <dialog>: focus trap, Escape and focus return come from the browser. */
function Lightbox({ title, shots, start, onClose }) {
  const dialogRef = useRef(null);
  const touchX = useRef(null);
  const [index, setIndex] = useState(start);
  const { t } = useLang();
  const shot = shots[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  const step = (by) => setIndex((i) => (i + by + shots.length) % shots.length);
  const close = () => dialogRef.current.close();

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  };

  // React events bubble through portals, so stop them before they reach the tab swipe handler.
  const onTouchStart = (e) => {
    e.stopPropagation();
    touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
  };

  const onTouchEnd = (e) => {
    e.stopPropagation();
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    // Leave the gesture alone while the user is pinch-zoomed in.
    if ((window.visualViewport?.scale ?? 1) > 1.01) return;
    if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={t({ en: `${title} screenshots`, tr: `${title} ekran görüntüleri` })}
      onClose={onClose}
      onClick={(e) => {
        // Backdrop, or the empty space beside the image
        if (e.target === e.currentTarget || e.target.tagName === 'FIGURE') close();
      }}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <figure className={`lightbox-figure${isPortrait(shot) ? ' lightbox-figure--portrait' : ''}`}>
        <img key={shot.src} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />
        <figcaption className="lightbox-bar">
          <span className="lightbox-caption" aria-live="polite">
            <span className="mono">
              {index + 1} / {shots.length}
            </span>
            {shot.caption}
          </span>
          <span className="lightbox-actions">
            {shots.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label={t({ en: 'Previous screenshot', tr: 'Önceki ekran görüntüsü' })}>
                  <Chevron flip />
                </button>
                <button type="button" onClick={() => step(1)} aria-label={t({ en: 'Next screenshot', tr: 'Sonraki ekran görüntüsü' })}>
                  <Chevron />
                </button>
              </>
            )}
            <button type="button" onClick={close} aria-label={t({ en: 'Close screenshots', tr: 'Ekran görüntülerini kapat' })}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </span>
        </figcaption>
      </figure>
    </dialog>,
    document.body
  );
}

function ScreenshotGallery({ title, shots }) {
  const [start, setStart] = useState(null);
  const { t } = useLang();
  // Phone screens are narrow, so they all fit on one row.
  const columns = isPortrait(shots[0]) ? Math.min(shots.length, 5) : 3;

  return (
    <>
      <ul className="shots" style={{ '--columns': columns }} aria-label={t({ en: `${title} screenshots`, tr: `${title} ekran görüntüleri` })}>
        {shots.map(({ src, caption, width, height }, i) => (
          <li key={src}>
            <button type="button" className="shot" onClick={() => setStart(i)} aria-label={t({ en: `Enlarge screenshot: ${caption}`, tr: `Ekran görüntüsünü büyüt: ${caption}` })}>
              <img src={src} alt="" width={width} height={height} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      {start !== null && <Lightbox title={title} shots={shots} start={start} onClose={() => setStart(null)} />}
    </>
  );
}

export default ScreenshotGallery;
