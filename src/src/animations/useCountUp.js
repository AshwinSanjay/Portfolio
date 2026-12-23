import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useCountUp = (targetNumber, options = {}) => {
  const elementRef = useRef(null);
  const { duration = 1.8, delay = 0, suffix = '', onComplete = null } = options;

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const obj = { val: 0 };

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: targetNumber,
          duration,
          delay,
          ease: 'power2.out',
          onUpdate: () => {
            if (el) {
              el.textContent = `${Math.floor(obj.val)}${suffix}`;
            }
          },
          onComplete: () => {
            if (el) {
              el.textContent = `${targetNumber}${suffix}`;
              if (typeof onComplete === 'function') onComplete(el);
            }
          },
        });
      },
    });

    return () => st.kill();
  }, [targetNumber, duration, delay, suffix, onComplete]);

  return elementRef;
};

