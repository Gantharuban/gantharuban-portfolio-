import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { impactStats } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ImpactMetricsSection({ focus = 'all' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const numEls = el.querySelectorAll('.impact-counter-num');
      numEls.forEach((numEl) => {
        const targetVal = parseInt(numEl.getAttribute('data-target') || '0', 10);
        const suffix = numEl.getAttribute('data-suffix') || '';

        if (reducedMotion) {
          numEl.textContent = `${targetVal}${suffix}`;
          return;
        }

        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: targetVal,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            numEl.textContent = `${Math.round(proxy.val)}${suffix}`;
          },
        });
      });

      gsap.from('.impact-stat-cell', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className={`impact-monolith-band focus-${focus}`}
      ref={containerRef}
      aria-label="Verified Impact Statistics"
    >
      <div className="impact-monolith-inner">
        <div className="impact-band-header">
          <span className="impact-band-kicker">VERIFIED FOOTPRINT &amp; OUTPUT</span>
          <span className="impact-band-rule" />
        </div>

        <div className="impact-monolith-grid">
          {impactStats.map((stat) => (
            <div key={stat.id} className="impact-stat-cell">
              <div className="impact-value-row">
                <span
                  className="impact-counter-num"
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                >
                  {stat.value}
                  {stat.suffix}
                </span>
              </div>
              <h4 className="impact-stat-label">{stat.label}</h4>
              <p className="impact-stat-detail">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
