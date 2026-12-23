import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotionPreference } from '../../context/MotionContext';

export const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const auraRef = useRef(null);
  const textRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const aura = auraRef.current;
    const label = textRef.current;
    if (!dot || !ring || !aura) return;

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power2.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power2.out' });
    const auraX = gsap.quickTo(aura, 'x', { duration: 0.55, ease: 'power2.out' });
    const auraY = gsap.quickTo(aura, 'y', { duration: 0.55, ease: 'power2.out' });

    let isVisible = false;

    const hideCursor = () => {
      if (!isVisible) return;
      isVisible = false;
      gsap.to([dot, ring, aura], { opacity: 0, duration: 0.2 });
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 768) {
        hideCursor();
        return;
      }

      if (!isVisible) {
        isVisible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
        gsap.to(aura, { opacity: 0.85, duration: 0.35 });
      }

      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      auraX(e.clientX);
      auraY(e.clientY);
    };

    const handlePointerOver = (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 768) return;
      const target = e.target;
      if (!target || !target.closest) return;

      const viewTarget = target.closest('[data-cursor="view"]');
      const dragTarget = target.closest('[data-cursor="drag"]');

      if (viewTarget) {
        gsap.to(ring, {
          width: 76,
          height: 76,
          backgroundColor: '#D90F1E',
          borderColor: '#FF1F2D',
          boxShadow: '0 0 35px rgba(255, 31, 45, 0.8)',
          duration: 0.28,
        });
        gsap.to(dot, { opacity: 0, duration: 0.18 });
        if (label) {
          label.textContent = 'VIEW';
          gsap.to(label, { opacity: 1, duration: 0.2 });
        }
        return;
      }

      if (dragTarget) {
        gsap.to(ring, {
          width: 70,
          height: 70,
          backgroundColor: 'rgba(217, 15, 30, 0.85)',
          borderColor: '#FF1F2D',
          boxShadow: '0 0 30px rgba(217, 15, 30, 0.7)',
          duration: 0.28,
        });
        gsap.to(dot, { opacity: 0, duration: 0.18 });
        if (label) {
          label.textContent = 'DRAG';
          gsap.to(label, { opacity: 1, duration: 0.2 });
        }
        return;
      }

      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.interactive-target')
      ) {
        gsap.to(ring, {
          width: 54,
          height: 54,
          backgroundColor: 'rgba(217, 15, 30, 0.18)',
          borderColor: '#FF1F2D',
          boxShadow: '0 0 25px rgba(255, 31, 45, 0.5)',
          duration: 0.22,
        });
        gsap.to(dot, { opacity: 1, scale: 1.4, duration: 0.2 });
        if (label) {
          label.textContent = '';
          gsap.to(label, { opacity: 0, duration: 0.1 });
        }
      } else {
        gsap.to(ring, {
          width: 36,
          height: 36,
          backgroundColor: 'transparent',
          borderColor: 'rgba(217, 15, 30, 0.65)',
          boxShadow: '0 0 12px rgba(217, 15, 30, 0.3)',
          duration: 0.22,
        });
        gsap.to(dot, { opacity: 1, scale: 1, duration: 0.2 });
        if (label) {
          label.textContent = '';
          gsap.to(label, { opacity: 0, duration: 0.1 });
        }
      }
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 768) {
        hideCursor();
        return;
      }
      gsap.to(ring, { scale: 0.85, duration: 0.12 });
    };

    const handlePointerUp = (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 768) return;
      gsap.to(ring, { scale: 1, duration: 0.18 });
    };

    const handleResize = () => {
      if (window.innerWidth < 768) {
        hideCursor();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('resize', handleResize);
    document.addEventListener('mouseleave', hideCursor);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mouseleave', hideCursor);
    };
  }, [motionEnabled]);

  return (
    <>
      {/* Soft trailing crimson aura */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 w-44 h-44 rounded-full pointer-events-none z-[99997] -translate-x-1/2 -translate-y-1/2 opacity-0 bg-[radial-gradient(circle_at_center,rgba(217,15,30,0.16)_0%,rgba(217,15,30,0.05)_45%,transparent_72%)] blur-xl"
        style={{ willChange: 'transform, opacity' }}
      />

      {/* Center sharp red dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 w-2.5 h-2.5 bg-red-bright rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 opacity-0 shadow-[0_0_10px_#FF1F2D]"
        style={{ willChange: 'transform, opacity' }}
      />

      {/* Trailing crimson glow ring / magnetic label */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="hidden md:flex fixed top-0 left-0 w-9 h-9 rounded-full border border-red-primary pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 opacity-0 items-center justify-center font-display font-black text-[11px] tracking-widest text-white uppercase"
        style={{ willChange: 'transform, opacity, width, height' }}
      >
        <span ref={textRef} className="opacity-0 select-none pointer-events-none drop-shadow-md" />
      </div>
    </>
  );
};
