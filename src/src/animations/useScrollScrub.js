import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollScrub = (animationCallback, options = {}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof animationCallback !== 'function') return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        animationCallback(el, gsap, ScrollTrigger, mm);
      });
    }, el);

    return () => ctx.revert();
  }, [animationCallback]);

  return containerRef;
};

