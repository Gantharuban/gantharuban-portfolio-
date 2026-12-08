import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RouterProvider, useRouter } from './router/Router';

import WelcomePage from './pages/WelcomePage';
import IdentitySelectionPage from './pages/IdentitySelectionPage';
import TechnicalPortfolioPage from './pages/TechnicalPortfolioPage';
import CreativePortfolioPage from './pages/CreativePortfolioPage';
import CompletePortfolioPage from './pages/CompletePortfolioPage';
import ProjectCaseStudyPage from './pages/ProjectCaseStudyPage';
import CinematicTransitionOverlay from './components/CinematicTransitionOverlay';

import './App.css';
import './styles/redesign.css';

gsap.registerPlugin(ScrollTrigger);

function AppRoutes() {
  const { path, transitionStage } = useRouter();

  // Normalize path (strip trailing slashes)
  const normalizedPath = path.replace(/\/+$/, '') || '/';

  const renderActivePage = () => {
    if (normalizedPath.startsWith('/project/')) {
      const projectId = normalizedPath.replace('/project/', '').trim();
      return <ProjectCaseStudyPage projectId={projectId} />;
    }

    switch (normalizedPath) {
      case '/':
      case '/home':
        return <WelcomePage />;
      case '/explore':
        return <IdentitySelectionPage />;
      case '/technical':
        return <TechnicalPortfolioPage />;
      case '/creative':
        return <CreativePortfolioPage />;
      case '/complete':
        return <CompletePortfolioPage />;
      default:
        return <WelcomePage />;
    }
  };

  return (
    <>
      <div className={`cinematic-scene-wrapper stage-${transitionStage}`}>
        {renderActivePage()}
      </div>
      <CinematicTransitionOverlay />
    </>
  );
}

export default function App() {
  // Initialize Lenis Smooth Scrolling & sync with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <RouterProvider>
      <div className="portfolio-app-shell">
        <AppRoutes />
      </div>
    </RouterProvider>
  );
}
