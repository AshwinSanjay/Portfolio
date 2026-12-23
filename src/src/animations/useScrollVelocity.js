import { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const useScrollVelocity = () => {
  const [velocity, setVelocity] = useState(0);

  useEffect(() => {
    let lastScroll = window.scrollY;
    let lastTime = performance.now();
    let animId;

    const checkVelocity = () => {
      const now = performance.now();
      const currentScroll = window.scrollY;
      const dt = Math.max(1, now - lastTime);
      const dy = currentScroll - lastScroll;
      const v = (dy / dt) * 15; // normalized velocity factor

      setVelocity((prev) => prev + (v - prev) * 0.15);

      lastScroll = currentScroll;
      lastTime = now;
      animId = requestAnimationFrame(checkVelocity);
    };

    animId = requestAnimationFrame(checkVelocity);
    return () => cancelAnimationFrame(animId);
  }, []);

  return velocity;
};

