import React, { useEffect, useRef, useState } from 'react';

/**
 * Purely visual "clip and slide up" text reveal for headlines. Renders the
 * exact same text node it is given (just wrapped for the clip effect) — no
 * content is split, added or removed.
 */
export default function TextReveal({ children, as: Tag = 'span', delay = 0, className = '' }) {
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
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`text-line-clip${revealed ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`}
    >
      <span style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</span>
    </Tag>
  );
}
