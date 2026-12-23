import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useAssemble
 * Smoothly assembles scattered/scaled elements into place on scroll using transform & opacity only.
 */
export const useAssemble = (containerRef, itemSelector = '.assemble-item', options = {}) => {
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const items = containerRef.current.querySelectorAll(itemSelector);
      if (!items || items.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        items.forEach((item, i) => {
          const seed = (i * 9301 + 49297) % 233280;
          const rnd = seed / 233280.0;
          const rnd2 = ((seed * 9301 + 49297) % 233280) / 233280.0;
          const rnd3 = ((seed * 49297 + 9301) % 233280) / 233280.0;

          const offsetX = (rnd - 0.5) * (options.spreadX ?? 80);
          const offsetY = 24 + rnd2 * (options.spreadY ?? 32);
          const offsetRot = (rnd3 - 0.5) * (options.spreadRot ?? 5);
          const offsetScale = options.fromScale ?? 0.88;

          gsap.fromTo(
            item,
            {
              x: offsetX,
              y: offsetY,
              rotation: offsetRot,
              scale: offsetScale,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: options.perItem ? item : options.trigger || containerRef.current,
                start: options.start || 'top 94%',
                end: options.end || 'top 60%',
                scrub: options.scrub ?? 0.65,
              },
            }
          );
        });
      });

      mm.add('(max-width: 767px)', () => {
        items.forEach((item, i) => {
          const offsetX = (i % 2 === 0 ? -1 : 1) * 14;
          gsap.fromTo(
            item,
            {
              x: offsetX,
              y: 26,
              scale: 0.92,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: options.perItem ? item : options.trigger || containerRef.current,
                start: 'top 95%',
                end: 'top 65%',
                scrub: options.scrub ?? 0.55,
              },
            }
          );
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef, itemSelector, options]);
};
