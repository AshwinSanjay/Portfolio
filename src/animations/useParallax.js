import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useParallax = (speed = 0.2, options = {}) => {
  const elementRef = useRef(null);
  const { direction = 'y', trigger = null } = options;

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const targetDistance = window.innerHeight * speed;

        if (direction === 'x') {
          gsap.fromTo(
            el,
            { x: -targetDistance },
            {
              x: targetDistance,
              ease: 'none',
              scrollTrigger: {
                trigger: trigger || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        } else {
          gsap.fromTo(
            el,
            { y: targetDistance },
            {
              y: -targetDistance,
              ease: 'none',
              scrollTrigger: {
                trigger: trigger || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, [speed, direction, trigger]);

  return elementRef;
};

