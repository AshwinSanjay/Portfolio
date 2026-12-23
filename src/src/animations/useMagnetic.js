import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useMotionPreference } from '../context/MotionContext';

/**
 * useMagnetic
 * Uses gsap.quickTo for ultra-smooth 60fps magnetic attraction to cursor
 */
export const useMagnetic = (strength = 0.35) => {
  const ref = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      !motionEnabled ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power2.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power2.out' });

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;

      xTo(distanceX * strength);
      yTo(distanceY * strength);
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1.1, 0.4)',
      });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength, motionEnabled]);

  return ref;
};
