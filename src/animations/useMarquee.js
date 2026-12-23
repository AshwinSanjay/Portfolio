import { useEffect, useRef } from 'react';
import { useScrollVelocity } from './useScrollVelocity';

export const useMarquee = (options = {}) => {
  const containerRef = useRef(null);
  const velocity = useScrollVelocity();
  const { baseSpeed = 1.0, direction = -1, pauseOnHover = true } = options;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let pos = 0;
    let animId = null;
    let isHovered = false;

    const onEnter = () => {
      if (pauseOnHover) isHovered = true;
    };
    const onLeave = () => {
      if (pauseOnHover) isHovered = false;
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);

    const animate = () => {
      if (!isHovered) {
        const velDelta = Math.min(Math.abs(velocity) * 0.5, 8);
        const speed = (baseSpeed + velDelta) * direction;
        pos += speed;
        el.style.transform = `translateX(${pos % 1000}px)`;
      }
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [baseSpeed, direction, pauseOnHover, velocity]);

  return containerRef;
};

