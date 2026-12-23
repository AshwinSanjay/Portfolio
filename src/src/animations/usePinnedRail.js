import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * usePinnedRail
 * Drives a horizontal scrolling track pinned to the viewport on desktop,
 * gracefully falling back to standard vertical stack on mobile/tablet.
 */
export const usePinnedRail = ({
  trackSelector = '.rail-track',
  panelsSelector = '.rail-panel',
  progressSelector = '.rail-progress',
  onProgress,
} = {}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const track = container.querySelector(trackSelector);
        const panels = container.querySelectorAll(panelsSelector);
        const progressBar = container.querySelector(progressSelector);

        if (!track || panels.length <= 1) return;

        // Calculate total horizontal travel needed
        const totalDistance = track.scrollWidth - window.innerWidth + 120;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: () => `+=${totalDistance * 1.15}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBar) {
                gsap.set(progressBar, { scaleX: self.progress });
              }
              if (onProgress) onProgress(self.progress);
            },
          },
        });

        tl.to(track, {
          x: () => -totalDistance,
          ease: 'none',
        });
      });
    }, container);

    return () => ctx.revert();
  }, [trackSelector, panelsSelector, progressSelector, onProgress]);

  return containerRef;
};
