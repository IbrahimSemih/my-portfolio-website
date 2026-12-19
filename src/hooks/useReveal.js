import { useEffect } from 'react';

/**
 * Adds `is-visible` to every [data-reveal] element the first time it scrolls into view.
 * Elements can set `--reveal-delay` inline to stagger.
 */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/** Returns the id of the section currently in the middle of the viewport. */
export function observeActiveSection(ids, onChange) {
  const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
  if (!els.length || !('IntersectionObserver' in window)) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) onChange(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  els.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}
