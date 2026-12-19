import React, { useEffect, useRef, useState } from 'react';

/**
 * Purely visual scroll-reveal wrapper: fades/slides its children in once they
 * enter the viewport. Renders its children unchanged — only a CSS class and
 * inline transition-delay are added, so content and behaviour are untouched.
 */
export default function Reveal({ children, as: Tag = 'div', effect = 'up', delay = 0, className = '', once = true, style, ...rest }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            if (once) observer.unobserve(node);
          } else if (!once) {
            setRevealed(false);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      data-reveal={effect}
      className={`reveal-on-scroll${revealed ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
