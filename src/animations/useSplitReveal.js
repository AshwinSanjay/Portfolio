import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useSplitReveal = (options = {}) => {
  const containerRef = useRef(null);
  const {
    type = 'lines', // 'lines' | 'words' | 'letters'
    stagger = 0.06,
    duration = 0.8,
    delay = 0,
    ease = 'power3.out',
    start = 'top 85%',
  } = options;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.split-reveal-item');
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        {
          y: '100%',
          opacity: 0,
          rotateX: type === 'letters' ? 30 : 0,
        },
        {
          y: '0%',
          opacity: 1,
          rotateX: 0,
          stagger,
          duration,
          delay,
          ease,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [type, stagger, duration, delay, ease, start]);

  return containerRef;
};

