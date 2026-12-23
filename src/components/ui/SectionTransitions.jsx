import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionPreference } from '../../context/MotionContext';

gsap.registerPlugin(ScrollTrigger);

// 1. Hero -> About: Crimson laser bridge & reticle pill
export const HeroToAboutTransition = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const badgeRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0.08, opacity: 0.25 },
          {
            scaleX: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 95%',
              end: 'top 45%',
              scrub: 0.7,
            },
          }
        );
      }
      if (badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { y: 14, scale: 0.85, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 92%',
              end: 'top 52%',
              scrub: 0.7,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-12 -mt-6 -mb-6 flex items-center justify-center pointer-events-none z-20"
      aria-hidden="true"
    >
      <div
        ref={lineRef}
        className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-red-bright to-transparent origin-center shadow-[0_0_16px_#FF1F2D]"
      />
      <div
        ref={badgeRef}
        className="absolute px-3.5 py-1 rounded-full bg-[#0A0A0C] border border-red-primary/45 text-[10px] font-mono uppercase tracking-[0.22em] text-[#E5E5EC] shadow-[0_0_20px_rgba(217,15,30,0.35)]"
      >
        01 → 02 // PROFILE
      </div>
    </div>
  );
};

// 2. About -> Skills: Centered hairline reveal
export const AboutToSkillsTransition = () => {
  const containerRef = useRef(null);
  const barRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;
    const el = barRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0.2, opacity: 0.25 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <div ref={containerRef} className="relative w-full h-6 overflow-hidden pointer-events-none z-20 flex items-center justify-center" aria-hidden="true">
      <div
        ref={barRef}
        className="w-3/4 h-[1px] bg-gradient-to-r from-transparent via-red-primary/65 to-transparent origin-center"
      />
    </div>
  );
};

// 3. Skills -> Projects: Subtle crimson aperture divider
export const SkillsToProjectsTransition = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;
    const el = lineRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0.2, opacity: 0.25 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <div ref={containerRef} className="relative w-full h-8 overflow-hidden pointer-events-none z-20 flex items-center justify-center" aria-hidden="true">
      <div
        ref={lineRef}
        className="w-4/5 h-[1px] bg-gradient-to-r from-transparent via-red-bright/65 to-transparent origin-center"
      />
    </div>
  );
};

// 4. Projects -> Certificates: Subtle crimson pulse line
export const ProjectsToCertificatesTransition = () => {
  const containerRef = useRef(null);
  const pulseRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;
    const el = pulseRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.25, scaleX: 0.25 },
        {
          opacity: 0.9,
          scaleX: 1,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <div ref={containerRef} className="relative w-full h-8 overflow-hidden pointer-events-none z-20 flex items-center justify-center" aria-hidden="true">
      <div
        ref={pulseRef}
        className="w-full h-[1px] bg-gradient-to-r from-transparent via-red-primary/55 to-transparent origin-center"
      />
    </div>
  );
};

// 5. Certificates -> Education: Vertical laser drop connector
export const CertificatesToEducationTransition = () => {
  const containerRef = useRef(null);
  const headRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;
    const el = headRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleY: 0.2, opacity: 0.25 },
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <div ref={containerRef} className="relative w-full h-12 overflow-hidden pointer-events-none z-20 flex items-center justify-center" aria-hidden="true">
      <div
        ref={headRef}
        className="w-[2px] h-full bg-gradient-to-b from-red-primary/70 to-red-bright origin-top shadow-[0_0_12px_#FF1F2D]"
      />
    </div>
  );
};

// 6. Education -> Contact: Timeline line descends into Contact
export const EducationToContactTransition = () => {
  const containerRef = useRef(null);
  const headRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;
    const el = headRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleY: 0.2, opacity: 0.25 },
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <div ref={containerRef} className="relative w-full h-12 overflow-hidden pointer-events-none z-20 flex items-center justify-center" aria-hidden="true">
      <div
        ref={headRef}
        className="w-[2px] h-full bg-gradient-to-b from-red-primary to-red-bright origin-top shadow-[0_0_12px_#FF1F2D]"
      />
    </div>
  );
};

// 7. Contact -> Footer: Center-expanding divider
export const ContactToFooterTransition = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;
    const el = lineRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0.2, opacity: 0.25 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 94%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <div ref={containerRef} className="relative w-full h-[1px] overflow-hidden pointer-events-none z-20" aria-hidden="true">
      <div
        ref={lineRef}
        className="w-full h-full bg-gradient-to-r from-transparent via-red-primary/75 to-transparent origin-center shadow-[0_0_10px_#D90F1E]"
      />
    </div>
  );
};
