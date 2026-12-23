import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { Send, X, Sparkles } from 'lucide-react';

const QUICK_STARTERS = [
  {
    label: '🚀 Website',
    text: "Hi Ashwin! I'm looking to build a modern website for my business.",
  },
  {
    label: '⚡ MERN App',
    text: "Hi Ashwin! I'd like to discuss building a custom full-stack MERN web app.",
  },
  {
    label: '🛠️ Fix / UI',
    text: 'Hi Ashwin! I need help with frontend UI updates or bug fixes.',
  },
  {
    label: '👋 Say Hi',
    text: "Hi Ashwin! I saw your portfolio and would love to connect.",
  },
];

export const WhatsAppButton = ({ phone = '+91 9342011411' }) => {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(QUICK_STARTERS[0].text);
  const [activeStarter, setActiveStarter] = useState(QUICK_STARTERS[0].label);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        setVisible(rect.top <= window.innerHeight * 0.65);
      } else {
        setVisible(window.scrollY > 500);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const digits = String(phone || '+91 9342011411').replace(/\D/g, '') || '919342011411';
  const whatsappUrl = `https://wa.me/${digits}?text=${encodeURIComponent(
    draft.trim() || "Hi Ashwin, I'd like to discuss a freelance project with you."
  )}`;

  const handleStarterSelect = (item) => {
    setActiveStarter(item.label);
    setDraft(item.text);
  };

  const handleButtonClick = () => {
    if (isDraggingRef.current) return;
    setOpen((prev) => !prev);
  };

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3 pointer-events-none">
          {/* Quick-Chat Launcher Popover */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="pointer-events-auto w-[calc(100vw-2rem)] max-w-[320px] rounded-2xl bg-[#0D0D10]/95 backdrop-blur-xl border border-red-primary/50 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_24px_rgba(217,15,30,0.22)] overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#1A080B] to-[#111114] border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-center text-[#25D366]">
                      <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white font-body leading-tight">
                        Ashwin Sanjay R
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#B4B4BC]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
                        Fast reply on WhatsApp
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close WhatsApp quick chat"
                    className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Body */}
                <div className="p-3.5 space-y-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-red-bright">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>Pick a quick message or write your own</span>
                  </div>

                  {/* Quick Starter Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_STARTERS.map((item) => {
                      const selected = activeStarter === item.label;
                      return (
                        <motion.button
                          key={item.label}
                          type="button"
                          whileTap={{ scale: 0.93 }}
                          onClick={() => handleStarterSelect(item)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-red-primary/25 border-red-bright text-white'
                              : 'bg-white/5 border-white/10 text-[#C4C4CC] hover:border-red-primary/60 hover:text-white'
                          }`}
                        >
                          {item.label}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Editable Draft Message */}
                  <textarea
                    rows={2}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    aria-label="WhatsApp message draft"
                    placeholder="Type your message..."
                    className="w-full px-3 py-2 rounded-xl bg-[#151519] border border-white/10 text-xs text-white placeholder-[#8E8E98] focus:outline-none focus:border-red-bright resize-none"
                  />

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                    className="w-full py-2.5 px-4 rounded-xl bg-red-primary hover:bg-red-bright text-white font-mono text-[11px] uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(217,15,30,0.4)] transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                    <span>Start WhatsApp Chat</span>
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Playable Elastic Draggable + Wiggling WhatsApp Button (Crimson Edge) */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.45}
            dragTransition={{ bounceStiffness: 420, bounceDamping: 18 }}
            onDragStart={() => {
              isDraggingRef.current = true;
            }}
            onDragEnd={() => {
              setTimeout(() => {
                isDraggingRef.current = false;
              }, 80);
            }}
            initial={{ scale: 0.4, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.4, opacity: 0, y: 18 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="pointer-events-auto relative cursor-grab active:cursor-grabbing"
          >
            {/* Subtle Crimson Edge Sonar Pulse */}
            {!open && (
              <span
                aria-hidden="true"
                className="animate-ping absolute inset-0 rounded-full border border-red-bright/55 opacity-45 pointer-events-none"
              />
            )}

            <motion.button
              type="button"
              onClick={handleButtonClick}
              aria-label={open ? 'Close WhatsApp quick chat' : 'Open WhatsApp quick chat'}
              aria-expanded={open}
              title="Tap to chat or drag me!"
              whileHover={{ rotate: [0, -12, 12, -6, 3, 0] }}
              transition={{ duration: 0.45 }}
              className="relative group flex items-center gap-0 sm:hover:gap-2.5 rounded-full bg-[#0D0D0F]/95 backdrop-blur-md border border-red-primary/70 hover:border-red-bright p-2.5 sm:p-3 text-white shadow-[0_8px_28px_rgba(0,0,0,0.75)] hover:shadow-[0_0_26px_rgba(255,31,45,0.55)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright cursor-pointer"
            >
              <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366]/15 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-[#050505] transition-colors shrink-0">
                {open ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
              <span className="hidden sm:inline-block max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[120px] transition-all duration-300 font-mono text-[11px] uppercase tracking-wider font-bold text-white group-hover:pr-1">
                {open ? 'Close' : 'WhatsApp'}
              </span>
            </motion.button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
