import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * useDraggable
 * Gives any element buttery smooth, 60fps draggable physics with velocity momentum,
 * boundary clamping, and elastic spring-back to its origin.
 */
export const useDraggable = ({
  springBack = true,
  maxDistance = 150,
  onDragStart,
  onDragEnd,
} = {}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let currentY = 0;
    let lastTime = 0;
    let vx = 0;
    let vy = 0;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
    const rotTo = gsap.quickTo(el, 'rotation', { duration: 0.4, ease: 'power3.out' });

    const handlePointerDown = (e) => {
      // Ignore right click
      if (e.button !== 0) return;
      isDragging = true;
      startX = e.clientX - currentX;
      startY = e.clientY - currentY;
      lastTime = performance.now();
      vx = 0;
      vy = 0;

      el.style.cursor = 'grabbing';
      el.style.userSelect = 'none';
      el.style.zIndex = '50';

      if (onDragStart) onDragStart(e);
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    };

    const handlePointerMove = (e) => {
      if (!isDragging) return;
      const now = performance.now();
      const dt = Math.max(1, now - lastTime);

      const targetX = e.clientX - startX;
      const targetY = e.clientY - startY;

      vx = ((targetX - currentX) / dt) * 16;
      vy = ((targetY - currentY) / dt) * 16;

      currentX = targetX;
      currentY = targetY;
      lastTime = now;

      // Elastic resistance if beyond maxDistance
      let renderX = currentX;
      let renderY = currentY;
      const dist = Math.hypot(currentX, currentY);
      if (maxDistance && dist > maxDistance) {
        const excess = dist - maxDistance;
        const damped = maxDistance + excess * 0.25;
        const angle = Math.atan2(currentY, currentX);
        renderX = Math.cos(angle) * damped;
        renderY = Math.sin(angle) * damped;
      }

      xTo(renderX);
      yTo(renderY);
      rotTo(renderX * 0.08);
    };

    const handlePointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);

      el.style.cursor = 'grab';
      el.style.zIndex = '';

      if (springBack) {
        // Momentum throw followed by spring snap-back
        const throwX = currentX + vx * 6;
        const throwY = currentY + vy * 6;

        gsap.to(el, {
          x: throwX,
          y: throwY,
          duration: 0.2,
          ease: 'power2.out',
          onComplete: () => {
            gsap.to(el, {
              x: 0,
              y: 0,
              rotation: 0,
              duration: 0.85,
              ease: 'elastic.out(1.1, 0.4)',
              onComplete: () => {
                currentX = 0;
                currentY = 0;
              },
            });
          },
        });
      } else {
        // Settle with friction
        gsap.to(el, {
          x: currentX + vx * 10,
          y: currentY + vy * 10,
          rotation: 0,
          duration: 0.6,
          ease: 'power3.out',
        });
      }

      if (onDragEnd) onDragEnd();
    };

    el.style.cursor = 'grab';
    el.style.touchAction = 'none';
    el.addEventListener('pointerdown', handlePointerDown);

    return () => {
      el.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [springBack, maxDistance, onDragStart, onDragEnd]);

  return elementRef;
};
