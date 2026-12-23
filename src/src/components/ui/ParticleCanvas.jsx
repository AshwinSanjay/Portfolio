import React, { useEffect, useRef } from 'react';
import { useMotionPreference } from '../../context/MotionContext';

export const ParticleCanvas = ({ baseCount = 28 }) => {
  const canvasRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? Math.floor(baseCount * 0.45) : baseCount;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const particles = [];
    const colors = [
      'rgba(255, 42, 54, ',
      'rgba(217, 15, 30, ',
      'rgba(255, 90, 95, ',
      'rgba(180, 20, 30, ',
    ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 0.6,
        colorPrefix: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.55 + 0.15,
        baseSpeedY: Math.random() * 0.65 + 0.25,
        speedX: (Math.random() - 0.5) * 0.3,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayOffset: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.018;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.baseSpeedY;
        p.x += Math.sin(time + p.swayOffset) * 0.35 + p.speedX;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.colorPrefix}${p.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [baseCount, motionEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
    />
  );
};
