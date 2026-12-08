import { useEffect } from 'react';

/**
 * useScrollAnimation
 * High-performance IntersectionObserver hook for cinematic scroll reveals:
 * - Staggered section reveals
 * - Card entrances
 * - Heading mask sweeps
 * - Timeline step reveals
 */
export function useScrollAnimation(dependency = null) {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12,
    };

    const handleIntersect = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          // Once revealed, unobserve to free up observer resources
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    // Target elements to observe
    const targets = document.querySelectorAll(
      '.reveal-on-scroll, .reveal-stagger, .reveal-card, .reveal-heading, .reveal-mask, .reveal-timeline'
    );

    targets.forEach((el) => {
      // If already above the fold, reveal immediately
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [dependency]);
}
