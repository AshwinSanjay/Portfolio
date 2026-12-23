import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  GraduationCap,
  Layers,
  Languages,
  Mail,
  Phone,
  Briefcase,
  Award,
  RotateCw,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useMotionPreference } from '../../context/MotionContext';
import { useSectionReveal, createStaggerReveal } from '../../animations/useSectionReveal';
import { scrollTo } from '../../animations/useLenis';
import { resolveMediaUrl } from '../../services/api';

const DEFAULT_BIO =
  'Ashwin is a freelance Full Stack Developer specializing in the MERN stack (React.js, Node.js, Express.js, MongoDB) and MySQL. I partner with startups, founders, and small businesses to design and deliver responsive web applications, custom admin dashboards, and secure REST APIs—backed by a BCA foundation and verified IBM SkillsBuild certifications.';

const DEFAULT_FACTS = [
  { label: 'Availability', value: 'Open for Freelance & Contract Projects' },
  { label: 'Location', value: 'Chennai, India (Remote Worldwide)' },
  { label: 'Core Stack', value: 'MERN Stack (React.js, Node.js, Express.js, MongoDB) & MySQL' },
  { label: 'Languages', value: 'Tamil, English' },
  { label: 'Email', value: 'ashwinsanjaym22@gmail.com' },
  { label: 'Phone', value: '+91 9342011411' },
];

const DEFAULT_HIGHLIGHTS = [
  { label: 'Freelance Status', value: 'OPEN', detail: 'Accepting New Client Projects' },
  { label: 'Core Architecture', value: 'MERN + SQL', detail: 'End-to-End Web & API Builds' },
  { label: 'Certifications', count: 3, detail: 'IBM SkillsBuild Verified Badges' },
];

const getFactIcon = (label = '') => {
  const key = label.toLowerCase();
  if (key.includes('location')) return MapPin;
  if (key.includes('degree') || key.includes('education')) return GraduationCap;
  if (key.includes('stack')) return Layers;
  if (key.includes('language')) return Languages;
  if (key.includes('email')) return Mail;
  if (key.includes('phone')) return Phone;
  if (key.includes('cert')) return Award;
  return Briefcase;
};

export const AboutSection = ({ about, settings }) => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const sectionLineRef = useRef(null);
  const introColRef = useRef(null);
  const factsGridRef = useRef(null);
  const portraitColRef = useRef(null);
  const portraitTiltRef = useRef(null);
  const portraitGlareRef = useRef(null);
  const highlightsRef = useRef(null);

  const [selectedFact, setSelectedFact] = useState(null);
  const [selectedHighlight, setSelectedHighlight] = useState(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const { motionEnabled } = useMotionPreference();

  const handlePortraitPointerMove = (e) => {
    if (!motionEnabled || e.pointerType === 'touch' || isCardFlipped) return;
    const el = portraitTiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 14;

    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    if (portraitGlareRef.current) {
      portraitGlareRef.current.style.opacity = '1';
      portraitGlareRef.current.style.background = `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 31, 45, 0.24), rgba(255, 255, 255, 0.06) 40%, transparent 72%)`;
    }
  };

  const handlePortraitPointerLeave = () => {
    if (portraitTiltRef.current) {
      portraitTiltRef.current.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (portraitGlareRef.current) {
      portraitGlareRef.current.style.opacity = '0';
    }
  };

  const fullName = settings?.name || 'Ashwin Sanjay R';
  const location = settings?.location || 'Chennai, India';
  const bio = about?.bio || DEFAULT_BIO;
  const facts = about?.facts && about.facts.length > 0 ? about.facts : DEFAULT_FACTS;
  const highlights =
    about?.stats && about.stats.length > 0 ? about.stats : DEFAULT_HIGHLIGHTS;
  const imageSrc = resolveMediaUrl(
    about?.image || settings?.portraitUrl || '/assets/ashwin-portrait-crimson.jpg'
  );

  useSectionReveal(
    sectionRef,
    motionEnabled,
    (gsap, ScrollTrigger) => {
      createStaggerReveal(headerRef.current, {
        y: 22,
        duration: 0.6,
        trigger: sectionRef.current,
        start: 'top 88%',
      });

      if (sectionLineRef.current) {
        gsap.fromTo(
          sectionLineRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      if (introColRef.current) {
        const introBlocks = introColRef.current.querySelectorAll('.about-intro-item');
        createStaggerReveal(introBlocks, {
          y: 18,
          duration: 0.55,
          stagger: 0.08,
          trigger: introColRef.current,
          start: 'top 88%',
        });
      }

      if (factsGridRef.current) {
        const factCards = factsGridRef.current.querySelectorAll('.about-fact-card');
        createStaggerReveal(factCards, {
          y: 16,
          scale: 0.97,
          duration: 0.45,
          stagger: 0.05,
          trigger: factsGridRef.current,
          start: 'top 88%',
        });
      }

      if (portraitColRef.current) {
        createStaggerReveal(portraitColRef.current, {
          x: 22,
          y: 14,
          scale: 0.96,
          duration: 0.7,
          trigger: portraitColRef.current,
          start: 'top 88%',
        });
      }

      if (highlightsRef.current) {
        const cards = highlightsRef.current.querySelectorAll('.highlight-card');
        createStaggerReveal(cards, {
          y: 18,
          scale: 0.96,
          duration: 0.5,
          stagger: 0.08,
          trigger: highlightsRef.current,
          start: 'top 90%',
        });

        const digits = highlightsRef.current.querySelectorAll('.stat-digit');
        digits.forEach((el) => {
          const target = parseInt(el.getAttribute('data-target') || '0', 10);
          if (!target) return;
          const counter = { val: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: 'top 92%',
            once: true,
            fastScrollEnd: true,
            onEnter: () => {
              gsap.to(counter, {
                val: target,
                duration: 0.85,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = String(Math.round(counter.val));
                },
                onComplete: () => {
                  el.textContent = String(target);
                },
              });
            },
          });
        });
      }
    },
    [facts.length, highlights.length]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-14 sm:py-24 lg:py-28 bg-[#050505] overflow-hidden border-t border-white/5"
    >
      {/* Subtle Ambient Red Glow */}
      <div
        className="absolute left-0 bottom-0 w-[420px] h-[420px] bg-red-primary/10 blur-[140px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: 02 // ABOUT ME */}
        <div ref={headerRef} className="mb-6 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5 sm:mb-2">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-red-bright">
                02 // ABOUT ME
              </span>
            </div>

            <h2
              className="text-3xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-wider text-white leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
            >
              About Me
            </h2>
            <div
              ref={sectionLineRef}
              className="h-[2px] w-28 bg-gradient-to-r from-red-primary to-transparent mt-2 shadow-[0_0_12px_#D90F1E]"
            />
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#111113] border border-red-primary/35 text-xs font-mono uppercase tracking-wider text-[#F5F5F5]">
            <span className="w-2 h-2 rounded-full bg-red-bright shrink-0" aria-hidden="true" />
            <span>Available for Freelance &amp; Contract Work</span>
          </div>
        </div>

        {/* Balanced Two-Column Layout: Intro + Personal Details (Left) | Portrait (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-start">
          {/* Left Column: Introduction & Compact Personal Details */}
          <div ref={introColRef} className="lg:col-span-7 space-y-5 sm:space-y-7">
            {/* Scannable Lead + Role Summary */}
            <div className="about-intro-item space-y-2 sm:space-y-3">
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-red-bright">
                Freelance Full Stack Developer • MERN &amp; MySQL • {location}
              </p>
              <h3 className="text-lg sm:text-2xl font-body font-bold text-white leading-snug">
                {fullName} — Turning product ideas into reliable, production-ready web applications.
              </h3>
              <p className="text-xs sm:text-base font-editorial tracking-[0.01em] text-[#D4D4DC] leading-relaxed">
                {bio}
              </p>
            </div>

            {/* Compact Two-Column Grid of Key Facts */}
            <div
              ref={factsGridRef}
              className="grid grid-cols-2 gap-2.5 sm:gap-3.5 pt-1"
            >
              {facts.map((fact, idx) => {
                const key = fact.label || String(idx);
                const isSelected = selectedFact === key;
                const Icon = getFactIcon(fact.label);
                const labelLower = (fact.label || '').toLowerCase();
                const hideOnMobile = labelLower.includes('email') || labelLower.includes('phone');

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedFact((prev) => (prev === key ? null : key))}
                    aria-pressed={isSelected}
                    data-selected={isSelected ? 'true' : 'false'}
                    className={`${
                      hideOnMobile ? 'hidden sm:flex' : 'flex'
                    } about-fact-card interactive-card group text-left p-2.5 sm:p-4 rounded-xl bg-[#0D0D0F] border border-white/10 items-start gap-2.5 sm:gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]`}
                  >
                    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-red-primary/10 border border-red-primary/30 group-hover:bg-red-primary/20 group-hover:border-red-bright/60 flex items-center justify-center text-red-bright shrink-0 mt-0.5 transition-colors">
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#B4B4BC] group-hover:text-red-bright transition-colors block">
                        {fact.label}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-white font-body leading-snug break-words block mt-0.5">
                        {fact.value}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Factual Highlights Row */}
            <div
              ref={highlightsRef}
              className="grid grid-cols-3 gap-2 sm:gap-3 pt-3.5 sm:pt-4 border-t border-white/10"
            >
              {highlights.map((item, idx) => {
                const key = item.label || String(idx);
                const isSelected = selectedHighlight === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedHighlight((prev) => (prev === key ? null : key))}
                    aria-pressed={isSelected}
                    data-selected={isSelected ? 'true' : 'false'}
                    className="highlight-card interactive-card group text-left p-2.5 sm:p-4 rounded-xl bg-[#111112] border border-white/10 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                  >
                    <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                      <div
                        className="font-display text-xl sm:text-4xl font-black text-red-gradient leading-none"
                        style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
                      >
                        {typeof item.count === 'number' ? (
                          <span className="stat-digit" data-target={item.count}>
                            {item.count}
                          </span>
                        ) : (
                          <span>{item.value}</span>
                        )}
                      </div>
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full mt-1 transition-all ${
                          isSelected
                            ? 'bg-red-bright shadow-[0_0_8px_#FF1F2D] scale-110'
                            : 'bg-white/15 group-hover:bg-red-primary/70'
                        }`}
                      />
                    </div>
                    <div className="mt-1.5 sm:mt-2">
                      <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-white group-hover:text-red-bright transition-colors block leading-tight">
                        {item.label}
                      </span>
                      {item.detail && (
                        <span className="hidden sm:block text-xs font-body text-[#B4B4BC] mt-0.5">
                          {item.detail}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive 3D Tilt & Flip Portrait Card (Top on Mobile, Right on Desktop) */}
          <div ref={portraitColRef} className="lg:col-span-5 flex justify-center lg:justify-end order-first lg:order-last">
            <div className="relative w-full max-w-full sm:max-w-[400px] lg:max-w-[420px]">
              {/* Subtle Crimson Rim Offset Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl border border-red-primary/25 pointer-events-none"
              />

              {/* Corner Reticle Accents */}
              <span aria-hidden="true" className="pointer-events-none absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-red-bright/80 rounded-tl-md z-20" />
              <span aria-hidden="true" className="pointer-events-none absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-red-bright/80 rounded-tr-md z-20" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-red-bright/80 rounded-bl-md z-20" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-red-bright/80 rounded-br-md z-20" />

              <div
                ref={portraitTiltRef}
                onPointerMove={handlePortraitPointerMove}
                onPointerLeave={handlePortraitPointerLeave}
                onClick={() => {
                  handlePortraitPointerLeave();
                  setIsCardFlipped((prev) => !prev);
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isCardFlipped}
                aria-label={isCardFlipped ? 'Flip back to portrait' : 'Flip portrait to view developer spec card'}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsCardFlipped((prev) => !prev);
                  }
                }}
                style={{ perspective: 1200, transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                className="group relative rounded-2xl cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <motion.div
                  animate={{ rotateY: isCardFlipped ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative aspect-[4/5] w-full"
                >
                  {/* FRONT FACE: Framed Portrait */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 rounded-2xl overflow-hidden bg-[#111112] shadow-[0_24px_60px_rgba(0,0,0,0.85)] border border-white/10 group-hover:border-red-primary/60 transition-colors"
                  >
                    <img
                      src={imageSrc}
                      alt={`Portrait of ${fullName}, Full Stack Developer`}
                      className="w-full h-full object-cover object-top filter contrast-[1.04] group-hover:scale-[1.03] transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = resolveMediaUrl('/assets/ashwin-portrait-crimson.jpg');
                      }}
                    />

                    {/* Holographic Crimson Pointer Glare */}
                    <div
                      ref={portraitGlareRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-10"
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-85 pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Interactive Flip Hint Pill */}
                    <div className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-red-primary/45 group-hover:border-red-bright text-[10px] font-mono uppercase tracking-wider text-white shadow-lg transition-colors">
                      <RotateCw className="w-3 h-3 text-red-bright group-hover:rotate-90 transition-transform duration-300" aria-hidden="true" />
                      <span>Tap to Flip</span>
                    </div>

                    {/* Clean Caption Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 z-20 p-3.5 rounded-xl bg-[#0B0B0C]/92 backdrop-blur-md border border-white/10 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white font-body">
                          {fullName}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-red-bright uppercase tracking-wider">
                          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-bright opacity-75" />
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-bright" />
                          </span>
                          Freelancer
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#B4B4BC]">
                        <span>MERN Full Stack</span>
                        <span>{location}</span>
                      </div>
                    </div>
                  </div>

                  {/* BACK FACE: Interactive Developer Spec Card */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br from-[#19070B] via-[#0E0E11] to-[#070709] shadow-[0_24px_60px_rgba(217,15,30,0.22)] border border-red-primary/50 p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-red-bright">
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                          Freelance Spec
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#C4C4CC] px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                          <RotateCw className="w-3 h-3 text-red-bright" aria-hidden="true" />
                          Flip Back
                        </span>
                      </div>

                      <div>
                        <h4
                          className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-wide leading-none"
                          style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
                        >
                          {fullName}
                        </h4>
                        <p className="text-xs font-mono text-red-bright mt-1">
                          Available for New Client Projects
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-1 text-xs font-body">
                        {[
                          { k: 'Core Stack', v: 'React, Node.js, Express, MongoDB, MySQL' },
                          { k: 'Builds', v: 'Custom Web Apps, MVPs & REST APIs' },
                          { k: 'Delivery', v: '1–4 Weeks • Milestone Updates' },
                          { k: 'Badges', v: '3x IBM SkillsBuild Verified' },
                        ].map((row) => (
                          <div
                            key={row.k}
                            className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 flex flex-col gap-0.5"
                          >
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#B4B4BC]">
                              {row.k}
                            </span>
                            <span className="text-xs font-medium text-white">
                              {row.v}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollTo('#contact', { updateHash: true });
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-red-primary hover:bg-red-bright text-white font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(217,15,30,0.4)] transition-colors cursor-pointer"
                    >
                      <span>Start a Project</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
