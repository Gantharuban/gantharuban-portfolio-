/* eslint-disable react-refresh/only-export-components */
import { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { RouterContext, useRouter } from './RouterContext';

export { useRouter };

function getInitialPath() {
  if (typeof window === 'undefined') return '/';

  const hash = window.location.hash.replace(/^#\/?/, '/');
  if (hash && hash !== '/') {
    return hash.split('?')[0];
  }

  const pathname = window.location.pathname;
  if (pathname && pathname !== '/' && pathname !== '/index.html') {
    return pathname;
  }

  return '/';
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(getInitialPath);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionStage, setTransitionStage] = useState('idle'); // 'idle' | 'exit' | 'enter'
  const [transitionTarget, setTransitionTarget] = useState('');
  const timelineRef = useRef(null);

  const runEntrySequence = useCallback((reducedMotion) => {
    const overlay = document.querySelector('.cinematic-transition-overlay');
    const planes = overlay?.querySelectorAll('.trans-plane');
    const titleInner = overlay?.querySelector('.trans-title-inner');
    const kickerEl = overlay?.querySelector('.hud-lens-kicker');
    const axisLine = overlay?.querySelector('.transition-horizon-line');
    const sceneEl = document.querySelector('.cinematic-scene-wrapper');

    if (reducedMotion || !overlay || !planes?.length) {
      setTransitionStage('idle');
      setIsTransitioning(false);
      setTransitionTarget('');
      return;
    }

    const enterTl = gsap.timeline({
      onComplete: () => {
        setTransitionStage('idle');
        setIsTransitioning(false);
        setTransitionTarget('');
        if (sceneEl) gsap.set(sceneEl, { clearProps: 'transform,opacity' });
      },
    });
    timelineRef.current = enterTl;

    enterTl
      .to([titleInner, kickerEl], {
        y: '-110%',
        opacity: 0,
        duration: 0.24,
        ease: 'power2.in',
      })
      .to(
        axisLine,
        {
          scaleX: 0,
          opacity: 0,
          duration: 0.24,
          ease: 'power2.in',
        },
        '-=0.18'
      )
      // Opposing multi-plane unmask reveal
      .to(
        '.trans-plane-primary',
        {
          clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
          duration: 0.5,
          ease: 'power4.inOut',
        },
        '-=0.12'
      )
      .to(
        '.trans-plane-secondary',
        {
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
          duration: 0.52,
          ease: 'power4.inOut',
        },
        '-=0.46'
      )
      .to(
        '.trans-plane-accent',
        {
          scaleY: 0,
          duration: 0.42,
          ease: 'power3.inOut',
        },
        '-=0.45'
      )
      .fromTo(
        sceneEl,
        { scale: 1.018, opacity: 0.65 },
        { scale: 1, opacity: 1, duration: 0.48, ease: 'power3.out' },
        '-=0.44'
      );
  }, []);

  // Browser Back / Forward sync with dark cinematic reveal
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = getInitialPath();
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        setPath(nextPath);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      setTransitionTarget(nextPath);
      setIsTransitioning(true);
      setTransitionStage('exit');

      // Snap solid dark curtain closed over previous view, update route, and reveal
      requestAnimationFrame(() => {
        gsap.set('.trans-plane-primary', { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' });
        gsap.set('.trans-plane-secondary', { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' });
        gsap.set('.trans-plane-accent', { scaleY: 1 });
        gsap.set('.trans-title-inner', { y: '0%', opacity: 1 });
        gsap.set('.hud-lens-kicker', { y: 0, opacity: 1 });
        gsap.set('.transition-horizon-line', { scaleX: 1, opacity: 1 });

        setPath(nextPath);
        window.scrollTo({ top: 0, behavior: 'instant' });
        setTransitionStage('enter');

        setTimeout(() => {
          runEntrySequence(false);
        }, 120);
      });
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, [runEntrySequence]);

  const navigate = useCallback(
    (to, options = {}) => {
      if (!to) return;

      // Same-page smooth scroll anchor links
      if (to.includes('#')) {
        const [targetPath, targetHash] = to.split('#');
        const normalizedTargetPath = targetPath
          ? targetPath.startsWith('/')
            ? targetPath
            : `/${targetPath}`
          : path;

        if (normalizedTargetPath === path && targetHash) {
          const el =
            document.getElementById(targetHash) ||
            document.querySelector(`[name="${targetHash}"]`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
      }

      const cleanTo = to.startsWith('/') ? to.split('#')[0] : `/${to.split('#')[0]}`;
      if (cleanTo === path && !options.force) return;

      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        try {
          window.history.pushState(null, '', cleanTo);
        } catch {
          window.location.hash = cleanTo;
        }
        setPath(cleanTo);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      setTransitionTarget(cleanTo);
      setIsTransitioning(true);
      setTransitionStage('exit');

      requestAnimationFrame(() => {
        const sceneEl = document.querySelector('.cinematic-scene-wrapper');
        const overlay = document.querySelector('.cinematic-transition-overlay');

        if (!overlay) {
          try {
            window.history.pushState(null, '', cleanTo);
          } catch {
            window.location.hash = cleanTo;
          }
          setPath(cleanTo);
          window.scrollTo({ top: 0, behavior: 'instant' });
          setTransitionStage('idle');
          setIsTransitioning(false);
          return;
        }

        const exitTl = gsap.timeline();
        timelineRef.current = exitTl;

        // Initial positions for opposing multi-layer clip curtains
        exitTl
          .set('.trans-plane-primary', { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' })
          .set('.trans-plane-secondary', { clipPath: 'polygon(0 0%, 100% 0%, 100% 0%, 0 0%)' })
          .set('.trans-plane-accent', { scaleY: 0, transformOrigin: 'bottom center' })
          .set('.trans-title-inner', { y: '115%', opacity: 0 })
          .set('.hud-lens-kicker', { y: 12, opacity: 0 })
          .set('.transition-horizon-line', { scaleX: 0, opacity: 0 })

          // Phase 1 — Outgoing scene responds with controlled pull-back
          .to(sceneEl, {
            y: -18,
            scale: 0.985,
            opacity: 0.4,
            duration: 0.34,
            ease: 'power3.in',
          })
          // Phase 2 — Layered opposing curtains seal the viewport in deep obsidian
          .to(
            '.trans-plane-accent',
            {
              scaleY: 1,
              duration: 0.36,
              ease: 'power3.inOut',
            },
            '-=0.3'
          )
          .to(
            '.trans-plane-secondary',
            {
              clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
              duration: 0.4,
              ease: 'power4.inOut',
            },
            '-=0.28'
          )
          .to(
            '.trans-plane-primary',
            {
              clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
              duration: 0.42,
              ease: 'power4.inOut',
            },
            '-=0.34'
          )
          .to(
            '.transition-horizon-line',
            {
              scaleX: 1,
              opacity: 0.75,
              duration: 0.32,
              ease: 'power2.out',
            },
            '-=0.2'
          )
          .to(
            ['.hud-lens-kicker', '.trans-title-inner'],
            {
              y: '0%',
              opacity: 1,
              stagger: 0.06,
              duration: 0.32,
              ease: 'power3.out',
            },
            '-=0.24'
          )
          // Swap route cleanly under 100% obsidian cover
          .call(() => {
            try {
              window.history.pushState(null, '', cleanTo);
            } catch {
              window.location.hash = cleanTo;
            }
            setPath(cleanTo);
            window.scrollTo({ top: 0, behavior: 'instant' });
            setTransitionStage('enter');
          })
          .to({}, { duration: 0.14 })
          .call(() => {
            runEntrySequence(false);
          });
      });
    },
    [path, runEntrySequence]
  );

  const goBack = useCallback(() => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigate('/');
    }
  }, [navigate]);

  return (
    <RouterContext.Provider
      value={{
        path,
        isTransitioning,
        transitionStage,
        transitionTarget,
        navigate,
        goBack,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function Link({ to, children, className = '', onClick, ...props }) {
  const { navigate } = useRouter();

  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}
