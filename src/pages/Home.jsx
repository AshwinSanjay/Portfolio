import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from '../context/PortfolioContext';
import { useMotionPreference } from '../context/MotionContext';
import { scrollTo } from '../animations/useLenis';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CustomCursor } from '../components/ui/CustomCursor';
import { ScrollProgress } from '../components/ui/ScrollProgress';
import { AmbientLightOrb } from '../components/ui/AmbientLightOrb';
import { NumericSectionHUD } from '../components/ui/NumericSectionHUD';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';
import {
  HeroToAboutTransition,
  AboutToSkillsTransition,
  SkillsToProjectsTransition,
  ProjectsToCertificatesTransition,
  CertificatesToEducationTransition,
  EducationToContactTransition,
  ContactToFooterTransition,
} from '../components/ui/SectionTransitions';

import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { CertificatesSection } from '../components/sections/CertificatesSection';
import { EducationSection } from '../components/sections/EducationSection';
import { ContactSection } from '../components/sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const Home = () => {
  const { settings, about, skills, projects, certificates, education, loading } = usePortfolio();
  const { motionEnabled } = useMotionPreference();
  const [selectedService, setSelectedService] = useState('Custom Web App (MERN)');

  // Delegated cursor spotlight coordinates for all .interactive-card surfaces
  useEffect(() => {
    if (!motionEnabled) return;

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 768) return;
      const card = e.target.closest?.('.interactive-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', handlePointerMove);
  }, [motionEnabled]);

  // Refresh ScrollTrigger positions once data & fonts settle
  useEffect(() => {
    const refresh = () => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    if (!loading) {
      refresh();
      document.fonts?.ready?.then(refresh);
    }

    window.addEventListener('load', refresh);
    window.addEventListener('resize', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      window.removeEventListener('resize', refresh);
    };
  }, [loading, motionEnabled]);

  // Support direct hash links and browser back/forward navigation with fixed header offset
  useEffect(() => {
    const scrollToCurrentHash = (instant = false) => {
      const hash = window.location.hash;
      if (hash && hash !== '#') {
        scrollTo(hash, { instant });
      } else {
        scrollTo(0, { instant });
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    if (!loading && window.location.hash) {
      const timer = setTimeout(() => scrollToCurrentHash(false), 80);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  useEffect(() => {
    const handleHashOrHistory = () => {
      const hash = window.location.hash;
      if (hash && hash !== '#') {
        scrollTo(hash);
      } else {
        scrollTo(0);
      }
    };

    window.addEventListener('hashchange', handleHashOrHistory);
    window.addEventListener('popstate', handleHashOrHistory);
    return () => {
      window.removeEventListener('hashchange', handleHashOrHistory);
      window.removeEventListener('popstate', handleHashOrHistory);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F5F5F5] selection:bg-red-primary selection:text-white overflow-x-clip">
      {/* Global Grain and Vignette Overlays */}
      <div className="film-grain" aria-hidden="true" />
      <div className="vignette-overlay" aria-hidden="true" />

      {/* Interactive Elements */}
      <CustomCursor />
      <ScrollProgress />
      <AmbientLightOrb />
      <NumericSectionHUD />

      {/* Fixed Navigation Bar */}
      <Navbar settings={settings} />

      {/* Main Content */}
      <main id="main-content">
        <HeroSection settings={settings} />
        <HeroToAboutTransition />

        <AboutSection about={about} settings={settings} />
        <AboutToSkillsTransition />

        {/* Kinetic Freelance Stack Ticker */}
        <div
          aria-hidden="true"
          className="relative py-4 bg-[#070709] border-y border-white/5 overflow-hidden mask-linear select-none"
        >
          <div className="animate-marquee flex items-center gap-8 text-xs font-mono uppercase tracking-[0.24em] text-[#B4B4BC]">
            {[
              'MERN Full-Stack Development',
              'React.js & Tailwind CSS',
              'Node.js & Express APIs',
              'MongoDB & MySQL Databases',
              'Startup MVPs & Admin Portals',
              'Responsive UI Engineering',
              'JWT Auth & Secure Backends',
              'MERN Full-Stack Development',
              'React.js & Tailwind CSS',
              'Node.js & Express APIs',
              'MongoDB & MySQL Databases',
              'Startup MVPs & Admin Portals',
              'Responsive UI Engineering',
              'JWT Auth & Secure Backends',
            ].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 shrink-0">
                <span className="hover:text-white transition-colors">{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-bright shadow-[0_0_8px_#FF1F2D]" />
              </span>
            ))}
          </div>
        </div>

        <ServicesSection onSelectService={setSelectedService} />
        <SkillsToProjectsTransition />

        <SkillsSection skills={skills} />
        <SkillsToProjectsTransition />

        <ProjectsSection projects={projects} />
        <ProjectsToCertificatesTransition />

        <CertificatesSection certificates={certificates} />
        <CertificatesToEducationTransition />

        <EducationSection education={education} />
        <EducationToContactTransition />

        <ContactSection
          settings={settings}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <ContactToFooterTransition />
      </main>

      <Footer settings={settings} />
      <WhatsAppButton phone={settings?.phone} />
    </div>
  );
};
