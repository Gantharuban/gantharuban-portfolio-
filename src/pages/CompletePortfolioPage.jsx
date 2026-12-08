import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRouter } from '../router/Router';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ExperienceNavbar from '../components/ExperienceNavbar';
import ImpactMetricsSection from '../components/ImpactMetricsSection';
import Footer from '../components/Footer';
import AboutSection from '../sections/AboutSection';
import TechnicalSkillsSection from '../sections/TechnicalSkillsSection';
import TechnicalProjectsSection from '../sections/TechnicalProjectsSection';
import ExperienceSection from '../sections/ExperienceSection';
import AchievementsSection from '../sections/AchievementsSection';
import CreativeSection from '../sections/CreativeSection';
import CampusTvSection from '../sections/CampusTvSection';
import EventsSection from '../sections/EventsSection';
import ToolsSection from '../sections/ToolsSection';
import ContactSection from '../sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

const sectionLinks = [
  { id: 'complete-hero', label: 'Act I · Origin' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Case Studies' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Milestones' },
  { id: 'creative', label: 'Studio' },
  { id: 'campus-tv', label: 'Campus TV' },
  { id: 'events', label: 'Events' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
];

export default function CompletePortfolioPage() {
  const { navigate } = useRouter();
  const [activeSection, setActiveSection] = useState('complete-hero');
  useScrollAnimation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const ctx = gsap.context(() => {
      gsap.from('.complete-hero-content > *', {
        y: 35,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.reveal').forEach((elem) => {
        gsap.from(elem, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: elem,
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

  const scrollToAct = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="experience-page-root complete-experience-page">
      <div className="complete-bg-mesh" aria-hidden="true" />
      <div className="gold-glow top-glow" />
      <div className="red-glow mid-glow" />
      <div className="gold-glow bottom-glow" />

      <ExperienceNavbar
        experienceTitle="COMPLETE ARCHIVE"
        sectionLinks={sectionLinks}
        activeSection={activeSection}
      />

      <main className="experience-main-container">
        {/* Complete Unified Narrative Hero */}
        <section className="dedicated-hero complete-unified-hero" id="complete-hero">
          <div className="complete-hero-content">
            <div className="hero-kicker-pill complete-pill">
              <span className="kicker-unified-icon">◈</span>
              <span>MULTIDISCIPLINARY MASTER ARCHIVE · ENGINEER &times; CREATOR</span>
            </div>

            <h1 className="dedicated-hero-title">
              <span className="single-line-name">GANTHARUBAN&nbsp;S</span>
              <span className="title-sub">SILICON PRECISION &times; VISUAL STORYTELLING</span>
            </h1>

            <p className="dedicated-hero-lead">
              A connected multidisciplinary archive uniting custom RISC-V processor RTL verification and embedded robotics with cinematography, CapCut post-production, RYZEN DYNAMICS brand development, and 100+ campus event coordination &amp; media engagements.
            </p>

            {/* 3-Act Narrative Switcher Rail */}
            <div className="acts-switcher-rail">
              <button className="act-pill-btn" onClick={() => scrollToAct('about')}>
                <span className="act-num">ACT I</span>
                <strong>IDENTITY &amp; RIGOR</strong>
                <span>About &amp; Impact ↓</span>
              </button>
              <button className="act-pill-btn" onClick={() => scrollToAct('projects')}>
                <span className="act-num">ACT II</span>
                <strong>THE ENGINEER</strong>
                <span>RISC-V, TERRAGUARD-X, ML ↓</span>
              </button>
              <button className="act-pill-btn" onClick={() => scrollToAct('creative')}>
                <span className="act-num">ACT III</span>
                <strong>THE CREATOR</strong>
                <span>Cinema, RYZEN Brand, Events ↓</span>
              </button>
              <button className="act-pill-btn isolated-jump" onClick={() => navigate('/explore')}>
                <span className="act-num">SWITCH</span>
                <strong>FOCUSED PORTALS</strong>
                <span>Open Engineer or Creator ↗</span>
              </button>
            </div>
          </div>
        </section>

        {/* Verified Impact Counters */}
        <ImpactMetricsSection focus="all" />

        {/* ACT I */}
        <div className="act-divider-band">
          <span>ACT I</span>
          <strong>FOUNDATION &amp; MULTIDISCIPLINARY POSITIONING</strong>
        </div>
        <AboutSection />

        {/* ACT II */}
        <div className="act-divider-band">
          <span>ACT II</span>
          <strong>THE ENGINEER · HARDWARE, RTL &amp; APPLIED AI</strong>
        </div>
        <TechnicalSkillsSection />
        <TechnicalProjectsSection />
        <ExperienceSection />
        <AchievementsSection />

        {/* ACT III */}
        <div className="act-divider-band crimson-band">
          <span>ACT III</span>
          <strong>THE CREATOR · VISUAL DIRECTION, BRAND &amp; LEADERSHIP</strong>
        </div>
        <CreativeSection />
        <CampusTvSection />
        <EventsSection />
        <ToolsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
