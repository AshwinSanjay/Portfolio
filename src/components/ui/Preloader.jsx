import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = ({ onFinish }) => {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const duration = 1600; // ms
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setCount((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setDone(true);
            setTimeout(() => {
              if (onFinish) onFinish();
            }, 800);
          }, 200);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onFinish]);

  const letters = "ASHWIN".split("");

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#050505] text-white"
          exit={{
            clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Ambient red backglow */}
          <div className="absolute w-[450px] h-[450px] bg-red-primary/20 blur-[130px] rounded-full pointer-events-none" />

          {/* Staggered Logo Letters */}
          <div className="relative overflow-hidden flex items-center justify-center gap-1.5 mb-8">
            {letters.map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                className="font-display text-6xl md:text-8xl font-black text-red-gradient tracking-wider drop-shadow-2xl"
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.05em' }}
            animate={{ opacity: 1, letterSpacing: '0.25em' }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] text-[#9A9A9F] font-body mb-6"
          >
            MERN STACK DEVELOPER
          </motion.div>

          {/* 0 -> 100% counter & progress bar */}
          <div className="w-56 flex flex-col items-center gap-2">
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-red-gradient"
                style={{ width: `${Math.round(count)}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between w-full text-[11px] font-mono text-[#9A9A9F]">
              <span>INITIALIZING</span>
              <span className="text-red-bright font-bold">{Math.round(count)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

