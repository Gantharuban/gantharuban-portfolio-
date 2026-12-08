import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRouter } from '../router/Router';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ExperienceNavbar from '../components/ExperienceNavbar';
import ImpactMetricsSection from '../components/ImpactMetricsSection';
import Footer from '../components/Footer';
import CreativeSection from '../sections/CreativeSection';
import RyzenShowcase from '../components/RyzenShowcase';
import CampusTvSection from '../sections/CampusTvSection';
import EventsSection from '../sections/EventsSection';
import ToolsSection from '../sections/ToolsSection';
import ContactSection from '../sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

const sectionLinks = [
  { id: 'creative-hero', label: 'Studio' },
  { id: 'creative-about', label: 'Philosophy' },
  { id: 'creative', label: 'Disciplines' },
  { id: 'ryzen', label: 'RYZEN Brand' },
  { id: 'campus-tv', label: 'Campus TV' },
  { id: 'events', label: 'Events' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
];

export default function CreativePortfolioPage() {
  const { navigate } = useRouter();
  const [activeSection, setActiveSection] = useState('creative-hero');
  useScrollAnimation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.cinema-frame-stage > *', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
      });

      // Subtle scroll parallax on Creator studio dossier card
      gsap.to('.cinema-slate-aside', {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.creative-cinema-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // Editorial masked title wipes
      gsap.utils.toArray('.section-title-main').forEach((heading) => {
        gsap.from(heading, {
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Distinct entrance on Creative Showcase, RYZEN blue/white stage, Campus TV, and Contact
      gsap.utils.toArray('.creative-showcase-card, .ryzen-showcase-container, .campus-tv-card, .contact-cinema-slate').forEach((el) => {
        gsap.from(el, {
          scale: 0.975,
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = sectionLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="experience-page-root creative-experience-page">
      <div className="creative-bg-atmosphere" aria-hidden="true" />
      <div className="red-glow top-glow" />
      <div className="gold-glow bottom-glow" />

      <ExperienceNavbar
        experienceTitle="THE CREATOR"
        sectionLinks={sectionLinks}
        activeSection={activeSection}
      />

      <main className="experience-main-container">
        {/* EDITORIAL CREATOR STUDIO HERO (Clean Authentic Metadata Only) */}
        <section className="dedicated-hero creative-cinema-hero" id="creative-hero">
          <div className="cinema-frame-stage">
            <div className="cinema-letterbox-bar top-bar">
              <span>CREATIVE PORTFOLIO · GANTHARUBAN&nbsp;S</span>
              <span>CINEMATOGRAPHY · DESIGN · BRAND · EVENTS</span>
            </div>

            <div className="cinema-hero-split">
              <div className="cinema-title-col">
                <div className="hero-kicker-pill creative-pill">
                  <span className="kicker-cam-icon">◉</span>
                  <span>CINEMATOGRAPHY · CAPCUT EDITING · GRAPHIC DESIGN · EVENTS</span>
                </div>

                <h1 className="dedicated-hero-title">
                  THE CREATOR
                  <span className="title-sub single-line-name">GANTHARUBAN&nbsp;S</span>
                </h1>

                <p className="cinema-editorial-quote">
                  &ldquo;Every frame is a deliberate choice. Every edit sets the emotional pulse.&rdquo;
                </p>

                <p className="dedicated-hero-lead">
                  Beyond hardware schematics, I shape visual stories through cinematography, rhythm-driven CapCut editing, Canva &amp; Adobe Photoshop design, brand development at RYZEN DYNAMICS, and Campus TV coordination.
                </p>

                <div className="eng-hero-actions">
                  <button
                    className="spread-case-btn primary"
                    onClick={() => document.getElementById('creative')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    EXPLORE VISUAL DISCIPLINES <span>↓</span>
                  </button>
                  <button
                    className="spread-lab-toggle"
                    onClick={() => navigate('/technical')}
                  >
                    SWITCH TO ENGINEER PORTFOLIO ↗
                  </button>
                </div>
              </div>

              {/* Right Creative Summary Panel */}
              <aside className="cinema-slate-aside">
                <div className="slate-aside-card">
                  <div className="slate-aside-top">
                    <span>CREATIVE FOOTPRINT</span>
                    <span>MEDIA &amp; LEADERSHIP</span>
                  </div>

                  <div className="slate-highlight-stat">
                    <span className="big-stat">100+</span>
                    <div>
                      <strong>EVENTS ACROSS COORDINATION &amp; MEDIA</strong>
                      <p>Combined contributions across institutional coordination, Campus TV activities, and creative support.</p>
                    </div>
                  </div>

                  <div className="slate-disciplines-tags">
                    <div className="s-tag-row">
                      <span>BRAND IDENTITY</span>
                      <strong>RYZEN DYNAMICS · Ryzo Mascot</strong>
                    </div>
                    <div className="s-tag-row">
                      <span>MEDIA ROLE</span>
                      <strong>Campus TV Event Coordinator</strong>
                    </div>
                    <div className="s-tag-row">
                      <span>SYMPOSIUMS</span>
                      <strong>Televerse 2025 (Events Head)</strong>
                    </div>
                    <div className="s-tag-row">
                      <span>SUITES</span>
                      <strong>CapCut · Photoshop · Canva</strong>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Impact Counter Monolith Band */}
        <ImpactMetricsSection focus="creator" />

        {/* Creative Vision Editorial Ruled Section (Replaces 3 generic boxes) */}
        <section className="content-section reveal" id="creative-about">
          <div className="section-heading reveal-heading">
            <div className="section-label-row">
              <span className="section-number-accent">01</span>
              <span className="section-label-divider">/</span>
              <span className="section-label-text">CREATIVE PHILOSOPHY</span>
            </div>
            <h2 className="section-title-main">
              Framing atmosphere.
              <br />
              <span>Synchronizing story and rhythm.</span>
            </h2>
            <p className="section-subtitle-main">
              Three guiding principles across camera work, post-production editing, and brand communication.
            </p>
          </div>

          <div className="creative-editorial-manifesto reveal-stagger">
            <div className="manifesto-row reveal-card">
              <span className="manifesto-idx">01</span>
              <div className="manifesto-title">Pacing &amp; Musical Rhythm</div>
              <p className="manifesto-desc">
                Cutting footage in CapCut around beat transients, match cuts, and emotional cadence rather than arbitrary timestamps.
              </p>
            </div>

            <div className="manifesto-row reveal-card">
              <span className="manifesto-idx">02</span>
              <div className="manifesto-title">Compositional Intent</div>
              <p className="manifesto-desc">
                Applying intentional framing ratios, depth layering, leading lines, and controlled lighting contrast to direct viewer attention.
              </p>
            </div>

            <div className="manifesto-row reveal-card">
              <span className="manifesto-idx">03</span>
              <div className="manifesto-title">Authentic Visual Storytelling</div>
              <p className="manifesto-desc">
                Translating emerging technology and campus milestones into posters, captions, and original mascots without hollow hype.
              </p>
            </div>
          </div>
        </section>

        {/* Visual Media Studio */}
        <CreativeSection />

        {/* RYZEN DYNAMICS (Blue & White Sub-Brand Theme) */}
        <section className="content-section reveal" id="ryzen">
          <div className="section-heading reveal-heading">
            <div className="section-label-row">
              <span className="section-number-accent">03</span>
              <span className="section-label-divider">/</span>
              <span className="section-label-text">STARTUP BRAND DEVELOPMENT</span>
            </div>
            <h2 className="section-title-main">
              RYZEN DYNAMICS <span>Brand &amp; Media Association.</span>
            </h2>
            <p className="section-subtitle-main">
              Digital Media &amp; Brand Development Associate shaping visual identity, announcements, and the official Ryzo mascot.
            </p>
          </div>

          <RyzenShowcase />
        </section>

        {/* Campus TV */}
        <CampusTvSection />

        {/* Events Leadership & 100+ Events Chronology */}
        <EventsSection />

        {/* Creative Tools */}
        <ToolsSection />

        {/* Framed Contact */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
