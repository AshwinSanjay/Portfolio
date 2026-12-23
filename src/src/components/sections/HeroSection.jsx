import React, { useRef, useEffect } from 'react';
import { ArrowRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin } from '../ui/SocialIcons';
import { ParticleCanvas } from '../ui/ParticleCanvas';
import { HeroCanvas3D } from '../ui/HeroCanvas3D';
import { useMagnetic } from '../../animations/useMagnetic';
import { scrollTo } from '../../animations/useLenis';
import { useMotionPreference } from '../../context/MotionContext';
import { resolveMediaUrl } from '../../services/api';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection = ({ settings }) => {
  const sectionRef = useRef(null);
  const contentWrapRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitInnerRef = useRef(null);
  const spotlightRef = useRef(null);
  const scrollCueRef = useRef(null);

  const btnPrimaryRef = useMagnetic(0.2);
  const btnSecondaryRef = useMagnetic(0.2);
  const btnResumeRef = useMagnetic(0.2);
  const { motionEnabled } = useMotionPreference();

  const name = settings?.name || 'Ashwin Sanjay R';
  const greeting = settings?.heroGreeting || "Hello, I'm";
  const roles =
    settings?.roles && settings.roles.length > 0
      ? settings.roles
      : ['Freelance Full Stack Developer', 'MERN Stack Specialist', 'Web App & API Developer'];
  const tagline =
    settings?.tagline ||
    'Freelance Full Stack Developer building fast, scalable web applications, startup MVPs, and custom business platforms with React, Node.js, Express, MongoDB, and MySQL.';
  const cvUrl = resolveMediaUrl(settings?.cvUrl || '/assets/Ashwin_Sanjay_Resume.pdf');
  const portraitSrc = resolveMediaUrl(settings?.portraitUrl || '/assets/ashwin-portrait-crimson.jpg');
  const location = settings?.location || 'Chennai, India (Remote Worldwide)';
  const phone = settings?.phone || '+91 9342011411';
  const whatsappDigits = String(phone).replace(/\D/g, '') || '919342011411';
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    "Hi Ashwin, I'd like to discuss a freelance project with you."
  )}`;
  const socials = settings?.socials || {};
  const email = socials.email || 'ashwinsanjaym22@gmail.com';
  const isAvailable = settings?.openToWork ?? true;

  useEffect(() => {
    if (!motionEnabled) return;

    const ctx = gsap.context(() => {
      // 1. Refined entrance stagger on load
      const items = contentWrapRef.current?.querySelectorAll('.hero-stagger');
      if (items && items.length > 0) {
        gsap.from(items, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      if (portraitInnerRef.current) {
        gsap.from(portraitInnerRef.current, {
          y: 20,
          scale: 0.96,
          opacity: 0,
          duration: 0.65,
          delay: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const mm = gsap.matchMedia();

      // 2. Desktop subtle pointer depth + gentle Hero-to-About fade/recede
      mm.add('(min-width: 768px)', () => {
        let handleMouseMove;
        if (portraitInnerRef.current && spotlightRef.current && !window.matchMedia('(pointer: coarse)').matches) {
          const pX = gsap.quickTo(portraitInnerRef.current, 'x', { duration: 0.55, ease: 'power2.out' });
          const pY = gsap.quickTo(portraitInnerRef.current, 'y', { duration: 0.55, ease: 'power2.out' });
          const sX = gsap.quickTo(spotlightRef.current, 'x', { duration: 0.75, ease: 'power2.out' });
          const sY = gsap.quickTo(spotlightRef.current, 'y', { duration: 0.75, ease: 'power2.out' });

          handleMouseMove = (e) => {
            const dx = (e.clientX / window.innerWidth - 0.5) * 2;
            const dy = (e.clientY / window.innerHeight - 0.5) * 2;
            pX(dx * 8);
            pY(dy * 6);
            sX(dx * -14);
            sY(dy * -10);
          };
          window.addEventListener('mousemove', handleMouseMove, { passive: true });
        }

        if (contentWrapRef.current) {
          gsap.fromTo(
            contentWrapRef.current,
            { y: 0, scale: 1, opacity: 1 },
            {
              y: -26,
              scale: 0.97,
              opacity: 0.3,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (portraitWrapRef.current) {
          gsap.fromTo(
            portraitWrapRef.current,
            { y: 0, scale: 1, opacity: 1 },
            {
              y: -30,
              scale: 0.97,
              opacity: 0.3,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        return () => {
          if (handleMouseMove) {
            window.removeEventListener('mousemove', handleMouseMove);
          }
        };
      });

      mm.add('(max-width: 767px)', () => {
        if (contentWrapRef.current) {
          gsap.fromTo(
            contentWrapRef.current,
            { y: 0, scale: 1, opacity: 1 },
            {
              y: -24,
              scale: 0.94,
              opacity: 0.15,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom 25%',
                scrub: 0.6,
              },
            }
          );
        }
        if (portraitWrapRef.current) {
          gsap.fromTo(
            portraitWrapRef.current,
            { y: 0, scale: 1, opacity: 1 },
            {
              y: -28,
              scale: 0.92,
              opacity: 0.15,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom 25%',
                scrub: 0.6,
              },
            }
          );
        }
      });

      if (scrollCueRef.current) {
        gsap.fromTo(
          scrollCueRef.current,
          { opacity: 1, y: 0 },
          {
            opacity: 0,
            y: -12,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=150',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  const handleViewProjects = (e) => {
    e.preventDefault();
    scrollTo('#projects', { updateHash: true });
  };

  const handleStartProject = (e) => {
    e.preventDefault();
    scrollTo('#contact', { updateHash: true });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-0 lg:min-h-[calc(100vh-1rem)] flex items-center justify-center overflow-hidden bg-[#050505] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle 3D & 2D Ambient Particle Layers */}
      <HeroCanvas3D />
      <ParticleCanvas baseCount={28} />

      {/* Controlled Crimson Spotlight Ambience */}
      <div
        ref={spotlightRef}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(217,15,30,0.3)_0%,_rgba(122,10,18,0.14)_45%,_transparent_72%)] blur-[85px] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Introduction */}
        <div ref={contentWrapRef} className="lg:col-span-7 flex flex-col justify-center space-y-3.5 sm:space-y-5">
          {/* Scene Tag & Availability */}
          <div className="hero-exit-block">
            <div className="hero-stagger flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-red-bright">
                01 // INTRODUCTION
              </span>
              <span className="text-white/20" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-red-primary/35 bg-[#111112]/90 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#F5F5F5]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {isAvailable && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-bright opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-bright shadow-[0_0_8px_#FF1F2D]" />
                </span>
                {isAvailable ? 'Available for Freelance' : 'Booked for Current Sprint'}
              </span>
            </div>
          </div>

          {/* Greeting */}
          <div className="hero-exit-block">
            <p className="hero-stagger font-script text-2xl sm:text-4xl text-[#F5F5F5] leading-none">
              {greeting}
            </p>
          </div>

          {/* Full Name */}
          <div className="hero-exit-block">
            <h1
              className="hero-stagger text-[42px] sm:text-6xl lg:text-[84px] font-black uppercase tracking-tight leading-[0.94] text-red-gradient drop-shadow-[0_10px_30px_rgba(217,15,30,0.35)]"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
            >
              {name}
            </h1>
          </div>

          {/* Target Roles (Settled & Complete) */}
          <div className="hero-exit-block">
            <div className="hero-stagger flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-base font-mono uppercase tracking-wider text-[#F5F5F5]">
              {roles.map((role, idx) => (
                <React.Fragment key={role}>
                  <span className={idx === 0 ? 'text-red-bright font-bold' : 'text-[#D4D4DC]'}>
                    {role}
                  </span>
                  {idx < roles.length - 1 && (
                    <span className="text-white/30" aria-hidden="true">/</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Concise Summary */}
          <div className="hero-exit-block">
            <p className="hero-stagger text-sm sm:text-base md:text-lg text-[#C4C4CC] font-editorial tracking-[0.01em] max-w-2xl leading-relaxed">
              {tagline}
            </p>
          </div>

          {/* Location & Contact Strip */}
          <div className="hero-exit-block">
            <div className="hero-stagger flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-mono text-[#B4B4BC] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-red-bright shrink-0" aria-hidden="true" />
                <span>{location}</span>
              </span>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded"
              >
                <Mail className="w-4 h-4 text-red-bright shrink-0" aria-hidden="true" />
                <span>{email}</span>
              </a>
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded"
              >
                <Phone className="w-4 h-4 text-red-bright shrink-0" aria-hidden="true" />
                <span>{phone}</span>
              </a>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="hero-exit-block">
            <div className="hero-stagger grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 pt-1 sm:pt-2">
              <div ref={btnPrimaryRef}>
                <a
                  href="#contact"
                  onClick={handleStartProject}
                  className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-md font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-red-primary hover:bg-red-bright transition-all duration-300 shadow-[0_0_24px_rgba(217,15,30,0.45)] hover:shadow-[0_0_32px_rgba(255,31,45,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                  <span className="relative z-10">Start a Project</span>
                  <ArrowRight className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </a>
              </div>

              <div ref={btnSecondaryRef}>
                <a
                  href="#projects"
                  onClick={handleViewProjects}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-md font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white border border-white/25 bg-[#0E0E11]/90 hover:bg-white/5 hover:border-red-primary transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </a>
              </div>

              <div ref={btnResumeRef} className="col-span-2 sm:col-span-1">
                <a
                  href={cvUrl}
                  download="Ashwin_Sanjay_Resume.pdf"
                  className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-md font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white border border-red-primary/50 bg-[#14090B]/90 hover:bg-red-primary/20 hover:border-red-bright transition-all duration-300 shadow-[0_0_18px_rgba(217,15,30,0.22)] hover:shadow-[0_0_28px_rgba(255,31,45,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  <Download className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-bright group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
                  <span className="relative z-10">Download Resume</span>
                </a>
              </div>
            </div>
          </div>

          {/* Verified Social Links */}
          <div className="hero-exit-block">
            <div className="hero-stagger flex items-center gap-3 pt-2">
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="w-10 h-10 rounded-full border border-white/15 bg-[#111112] flex items-center justify-center text-white/85 hover:text-white hover:border-red-primary hover:shadow-[0_0_15px_rgba(217,15,30,0.45)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-10 h-10 rounded-full border border-white/15 bg-[#111112] flex items-center justify-center text-white/85 hover:text-white hover:border-red-primary hover:shadow-[0_0_15px_rgba(217,15,30,0.45)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 rounded-full border border-white/15 bg-[#111112] flex items-center justify-center text-white/85 hover:text-white hover:border-red-primary hover:shadow-[0_0_15px_rgba(217,15,30,0.45)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${email}`}
                aria-label="Send Email"
                className="w-10 h-10 rounded-full border border-white/15 bg-[#111112] flex items-center justify-center text-white/85 hover:text-white hover:border-red-primary hover:shadow-[0_0_15px_rgba(217,15,30,0.45)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Seamless Foreground Portrait (Desktop Only) */}
        <div
          ref={portraitWrapRef}
          className="lg:col-span-5 relative hidden lg:flex items-center justify-center lg:order-last"
        >
          <div
            ref={portraitInnerRef}
            className="relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[480px] aspect-square"
          >
            {/* Ambient Crimson Rim Glow Behind Portrait */}
            <div
              className="animate-rim-breathe absolute inset-4 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(217,15,30,0.38),rgba(122,10,18,0.16)_48%,transparent_74%)] blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="relative z-10 w-full h-full"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 72% at 50% 44%, rgba(0,0,0,1) 46%, rgba(0,0,0,0.72) 64%, rgba(0,0,0,0.2) 82%, transparent 95%)',
                maskImage:
                  'radial-gradient(ellipse 68% 72% at 50% 44%, rgba(0,0,0,1) 46%, rgba(0,0,0,0.72) 64%, rgba(0,0,0,0.2) 82%, transparent 95%)',
              }}
            >
              <img
                src={portraitSrc}
                alt="Portrait of Ashwin Sanjay R, Full Stack Developer"
                className="w-full h-full object-cover object-top filter contrast-[1.04]"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.6) 14%, rgba(0,0,0,1) 34%)',
                  maskImage:
                    'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.6) 14%, rgba(0,0,0,1) 34%)',
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = resolveMediaUrl('/assets/ashwin-portrait-crimson.jpg');
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <div
        ref={scrollCueRef}
        className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1.5 text-[#B4B4BC] pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">
          Scroll to Explore
        </span>
        <div className="w-5 h-7 rounded-full border border-white/25 flex items-start justify-center p-1">
          <div className="animate-scroll-dot w-1.5 h-1.5 rounded-full bg-red-bright shadow-[0_0_6px_#FF1F2D]" />
        </div>
      </div>
    </section>
  );
};
