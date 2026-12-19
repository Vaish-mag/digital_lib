import { useEffect, useRef } from 'react';

/**
 * Lightweight scroll-linked parallax: as the attached element scrolls through
 * the viewport, it sets a CSS variable (--parallax-shift) that the
 * `.parallax-layer` utility class reads. Purely visual — no content/DOM
 * structure changes, just a transform on the element.
 */
export default function useParallax(strength = 0.12) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = node.getBoundingClientRect();
      const viewportMid = window.innerHeight / 2;
      const elementMid = rect.top + rect.height / 2;
      const distance = elementMid - viewportMid;
      node.style.setProperty('--parallax-shift', `${(distance * strength).toFixed(2)}px`);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [strength]);

  return ref;
}
