import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger stagger reveal helper.
 * Elements stay visible by default in HTML/CSS and clear inline styles on completion.
 */
export const createStaggerReveal = (targets, options = {}) => {
  const list =
    targets instanceof Element
      ? [targets]
      : Array.from(targets || []).filter(Boolean);

  if (list.length === 0) return null;

  const {
    x = 0,
    y = 20,
    scale = 1,
    duration = 0.55,
    stagger = 0.07,
    delay = 0,
    ease = 'power3.out',
    trigger = list[0],
    start = 'top 88%',
  } = options;

  return gsap.from(list, {
    x,
    y,
    scale,
    opacity: 0,
    duration,
    stagger,
    delay,
    ease,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger,
      start,
      once: true,
      fastScrollEnd: true,
    },
  });
};

/**
 * Reusable hook to bind viewport-triggered animations inside a section scope
 * while respecting motionEnabled / prefers-reduced-motion.
 */
export const useSectionReveal = (scopeRef, motionEnabled, setupFn, deps = []) => {
  useEffect(() => {
    if (!motionEnabled || !scopeRef.current) return;

    const ctx = gsap.context(() => {
      setupFn(gsap, ScrollTrigger, scopeRef.current);
    }, scopeRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motionEnabled, ...deps]);
};
