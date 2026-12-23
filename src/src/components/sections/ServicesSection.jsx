import React, { useRef, useState } from 'react';
import {
  Layers,
  Globe,
  Server,
  Sparkles,
  ArrowRight,
  Check,
  Clock,
} from 'lucide-react';
import { useMotionPreference } from '../../context/MotionContext';
import { useSectionReveal, createStaggerReveal } from '../../animations/useSectionReveal';
import { scrollTo } from '../../animations/useLenis';

const FREELANCE_SERVICES = [
  {
    id: 'Custom Web App (MERN)',
    num: '01',
    title: 'Custom Web Apps & MVPs',
    timeline: '2–6 Weeks',
    icon: Layers,
    summary:
      'End-to-end full-stack web applications built with React, Node.js, Express, and MongoDB—from interactive dashboards to startup MVPs.',
    deliverables: [
      'Responsive React.js frontend & state management',
      'Secure JWT authentication & role-based access',
      'Admin console, CRUD workflows & cloud deployment',
    ],
  },
  {
    id: 'Business / Portfolio Website',
    num: '02',
    title: 'Business & Portfolio Sites',
    timeline: '1–2 Weeks',
    icon: Globe,
    summary:
      'High-converting, mobile-first websites tailored for founders, agencies, and local businesses with clean motion and SEO.',
    deliverables: [
      'Custom dark/light UI with Tailwind CSS',
      'Fast page loads, SEO metadata & contact capture',
      'Accessible layout across desktop, tablet & mobile',
    ],
  },
  {
    id: 'REST API & Backend',
    num: '03',
    title: 'REST APIs & Databases',
    timeline: '1–3 Weeks',
    icon: Server,
    summary:
      'Reliable backend services and structured schemas in MongoDB or MySQL designed for clean integration and maintainability.',
    deliverables: [
      'RESTful Express.js endpoints & input validation',
      'MongoDB / MySQL schema design & optimization',
      'Third-party API, email (SMTP) & upload integration',
    ],
  },
  {
    id: 'UI / Frontend & Bug Fixes',
    num: '04',
    title: 'UI Implementation & Fixes',
    timeline: '3–7 Days',
    icon: Sparkles,
    summary:
      'Pixel-accurate conversion of designs into reusable React components, responsive fixes, and performance improvements.',
    deliverables: [
      'Figma / mockup to responsive React & Tailwind',
      'Cross-browser layout & mobile responsiveness fixes',
      'Component refactoring & API wiring cleanup',
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    desc: 'Clarify goals, features, timeline, and deliverables before writing a line of code.',
  },
  {
    step: '02',
    title: 'Architecture & UI',
    desc: 'Structure data models, API contracts, and responsive component layouts.',
  },
  {
    step: '03',
    title: 'Iterative Build',
    desc: 'Share staging previews with regular progress updates so nothing is a surprise.',
  },
  {
    step: '04',
    title: 'Launch & Handover',
    desc: 'Deploy cleanly with documented source code, env setup, and post-launch support.',
  },
];

export const ServicesSection = ({ onSelectService }) => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef(null);
  const workflowRef = useRef(null);
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const { motionEnabled } = useMotionPreference();

  useSectionReveal(sectionRef, motionEnabled, () => {
    createStaggerReveal(headerRef.current, {
      y: 20,
      duration: 0.55,
      trigger: sectionRef.current,
      start: 'top 88%',
    });

    const cards = cardsRef.current?.querySelectorAll('.service-card');
    if (cards && cards.length > 0) {
      createStaggerReveal(cards, {
        y: 22,
        scale: 0.97,
        duration: 0.55,
        stagger: 0.08,
        trigger: cardsRef.current,
        start: 'top 88%',
      });
    }

    const steps = workflowRef.current?.querySelectorAll('.workflow-step');
    if (steps && steps.length > 0) {
      createStaggerReveal(steps, {
        y: 16,
        duration: 0.45,
        stagger: 0.07,
        trigger: workflowRef.current,
        start: 'top 90%',
      });
    }
  });

  const handleInquire = (serviceId) => {
    setSelectedServiceId(serviceId);
    if (onSelectService) {
      onSelectService(serviceId);
    }
    scrollTo('#contact', { updateHash: true });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-14 sm:py-24 lg:py-28 bg-[#050505] overflow-hidden border-t border-white/5"
    >
      {/* Ambient Crimson Glow */}
      <div
        className="absolute left-1/3 top-1/4 w-[460px] h-[460px] bg-red-primary/10 blur-[160px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: 03 // SERVICES */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-3 sm:gap-4"
        >
          <div>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-red-bright block mb-1.5 sm:mb-2">
              03 // FREELANCE SERVICES
            </span>
            <h2
              className="text-3xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-wider text-white leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
            >
              Services &amp; Solutions
            </h2>
            <div className="h-[2px] w-28 bg-gradient-to-r from-red-primary to-transparent mt-2 shadow-[0_0_12px_#D90F1E]" />
          </div>

          <p className="text-sm text-[#B4B4BC] max-w-md font-body leading-relaxed">
            Flexible freelance engagements for startups, founders, and businesses—fixed-scope builds or milestone-based delivery.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {FREELANCE_SERVICES.map((service) => {
            const Icon = service.icon;
            const isSelected = selectedServiceId === service.id;
            return (
              <div key={service.id} className="service-card h-full">
                <article
                  onClick={(e) => {
                    if (e.target.closest('button, a')) return;
                    setSelectedServiceId((prev) => (prev === service.id ? null : service.id));
                  }}
                  data-selected={isSelected ? 'true' : 'false'}
                  className="group interactive-card relative h-full overflow-hidden rounded-2xl bg-[#0D0D0F]/95 border border-white/10 p-4 sm:p-7 flex flex-col justify-between shadow-[0_12px_32px_rgba(0,0,0,0.6)] cursor-pointer"
                >
                  {/* Top Crimson Rim Line */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-primary via-red-bright to-transparent origin-left transition-transform duration-300 ${
                      isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                  {/* Corner Ambient Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-red-primary/15 blur-3xl transition-opacity duration-300 ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div className="relative z-10 space-y-3 sm:space-y-5">
                    <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                      <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-red-primary/10 border border-red-primary/30 group-hover:bg-red-primary/20 group-hover:border-red-bright/60 flex items-center justify-center text-red-bright shrink-0 transition-colors">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-red-bright block">
                            Service {service.num}
                          </span>
                          <h3
                            className="font-display text-xl sm:text-3xl font-black uppercase tracking-wide text-white group-hover:text-red-bright transition-colors leading-none mt-0.5"
                            style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
                          >
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-[11px] font-mono text-[#D4D4DC] shrink-0">
                        <Clock className="w-3 h-3 text-red-bright" aria-hidden="true" />
                        <span>{service.timeline}</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-base text-[#C4C4CC] font-body leading-relaxed">
                      {service.summary}
                    </p>

                    <ul className="hidden sm:block space-y-2 pt-1">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E5E5EC] font-body"
                        >
                          <Check
                            className="w-4 h-4 text-red-bright shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-end sm:justify-between gap-4">
                    <span className="hidden sm:inline text-xs font-mono uppercase tracking-wider text-[#B4B4BC]">
                      Fixed Scope or Milestone
                    </span>
                    <button
                      type="button"
                      onClick={() => handleInquire(service.id)}
                      className="group/btn interactive-pill w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-red-primary/15 hover:bg-red-primary border border-red-primary/40 hover:border-red-bright text-white font-mono text-[11px] sm:text-xs uppercase tracking-wider font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright cursor-pointer"
                    >
                      <span>Request Service</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* 4-Step Freelance Process Strip */}
        <div
          ref={workflowRef}
          className="mt-6 sm:mt-10 p-4 sm:p-8 rounded-2xl bg-[#0B0B0D] border border-white/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 sm:mb-6 sm:pb-4 border-b border-white/10">
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-red-bright">
              How We Work Together
            </span>
            <span className="hidden sm:inline text-xs font-mono text-[#B4B4BC]">
              Transparent milestones • Direct communication
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="workflow-step space-y-1 sm:space-y-1.5">
                <span className="font-mono text-[11px] sm:text-xs font-bold text-red-bright block">
                  {item.step} //
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-body">
                  {item.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[#B4B4BC] font-body leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
