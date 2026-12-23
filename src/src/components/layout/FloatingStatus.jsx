import React from 'react';
import { motion } from 'framer-motion';

export const FloatingStatus = ({ openToWork = true }) => {
  if (!openToWork) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-md border border-white/10 bg-[#0B0B0C]/90 backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.85)] select-none pointer-events-auto hover:border-red-primary/60 transition-all group"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-bright opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-bright shadow-[0_0_8px_#FF1F2D]"></span>
      </span>
      <span className="font-display tracking-[0.14em] text-[11px] font-bold text-white uppercase group-hover:text-red-bright transition-colors">
        AVAILABLE FOR FREELANCE
      </span>
    </motion.div>
  );
};

