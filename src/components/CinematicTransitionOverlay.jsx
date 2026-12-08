import { useRouter } from '../router/Router';

const ROUTE_META = {
  '/': { label: 'GANTHARUBAN S', kicker: 'ORIGIN', mode: 'portal' },
  '/home': { label: 'GANTHARUBAN S', kicker: 'ORIGIN', mode: 'portal' },
  '/explore': { label: 'CHOOSE YOUR IDENTITY', kicker: 'PORTALS', mode: 'portal' },
  '/technical': { label: 'THE ENGINEER', kicker: 'TECHNICAL PORTFOLIO', mode: 'engineer' },
  '/creative': { label: 'THE CREATOR', kicker: 'CREATIVE PORTFOLIO', mode: 'creator' },
  '/complete': { label: 'COMPLETE PORTFOLIO', kicker: 'UNIFIED ARCHIVE', mode: 'portal' },
};

function getRouteMeta(target) {
  if (!target) {
    return { label: 'GANTHARUBAN S', kicker: 'SCENE SHIFT', mode: 'portal' };
  }
  if (target.startsWith('/project/')) {
    const slug = target.replace('/project/', '').toUpperCase().replace(/-/g, ' ');
    return {
      label: slug,
      kicker: 'ENGINEERING CASE STUDY',
      mode: 'case-study',
    };
  }
  return ROUTE_META[target] || { label: 'GANTHARUBAN S', kicker: 'PORTFOLIO', mode: 'portal' };
}

export default function CinematicTransitionOverlay() {
  const { isTransitioning, transitionStage, transitionTarget } = useRouter();
  const active = isTransitioning || transitionStage !== 'idle';
  const { label, kicker, mode } = getRouteMeta(transitionTarget);

  return (
    <div
      className={`cinematic-transition-overlay ${active ? 'is-active' : 'is-dormant'} mode-${mode}`}
      aria-hidden="true"
    >
      {/* 3 Opposing Multi-Layer Dark Architectural Masking Planes (GSAP Driven) */}
      <div className="trans-plane trans-plane-accent" />
      <div className="trans-plane trans-plane-secondary" />
      <div className="trans-plane trans-plane-primary">
        {mode === 'engineer' && <div className="eng-blueprint-grid" />}
      </div>

      {/* Controlled Gold Center Axis Line */}
      <div className="transition-horizon-line" />

      {/* Masked Editorial Title Readout */}
      <div className="cinematic-transition-hud">
        <div className="hud-lens-kicker">
          <span className="kicker-pulse-dot" />
          <span>{kicker}</span>
        </div>
        <div className="trans-title-mask">
          <div className="hud-lens-title trans-title-inner">{label}</div>
        </div>
      </div>
    </div>
  );
}
