import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { scrollTo } from '../../animations/useLenis';

const navLinks = [
  { name: 'HOME', href: '#home' },
  { name: 'ABOUT', href: '#about' },
  { name: 'SERVICES', href: '#services' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'CERTIFICATES', href: '#certificates' },
  { name: 'CONTACT', href: '#contact' },
];

export const Navbar = ({ settings }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 80);

      if (currentScrollY > 150) {
        if (currentScrollY > lastScrollY && !mobileMenuOpen) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);

      const sections = ['home', 'about', 'services', 'skills', 'projects', 'certificates', 'education', 'contact'];
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height || 72;
      const nearBottom =
        window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveSection('contact');
      } else {
        let current = 'home';
        for (const sec of sections) {
          const el = document.getElementById(sec);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= headerHeight + 80) {
              current = sec;
            }
          }
        }
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, mobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollTo(href, { updateHash: true });
    setMobileMenuOpen(false);
  };

  const openToWork = settings?.openToWork ?? true;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          isScrolled
            ? 'bg-[#050505]/95 backdrop-blur-md py-2.5 shadow-[0_4px_30px_rgba(0,0,0,0.85)] border-b border-white/10'
            : 'bg-transparent py-3 sm:py-4 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex flex-col items-start select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded"
          >
            <span className="font-display text-xl sm:text-3xl font-black text-red-primary tracking-wider leading-none group-hover:text-red-bright transition-colors">
              {settings?.name || 'Ashwin Sanjay R'}
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E5E5EC] font-semibold leading-tight mt-0.5">
              Freelance Full Stack Developer
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative font-body text-[12px] uppercase font-bold tracking-[0.14em] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded ${
                    isActive ? 'text-white' : 'text-[#B4B4BC] hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-red-primary shadow-[0_0_10px_#D90F1E]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Status Badge */}
          <div className="hidden sm:flex items-center gap-2.5">
            {openToWork && (
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex items-center gap-2 rounded-full border border-red-primary/40 bg-[#111112]/90 hover:border-red-bright px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase text-white transition-colors"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-bright opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-bright shadow-[0_0_8px_#FF1F2D]" />
                </span>
                <span>Hire Me</span>
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-lg text-white hover:text-red-bright transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[64px] z-40 bg-[#050505]/98 backdrop-blur-xl border-b border-white/10 lg:hidden flex flex-col p-6 overflow-y-auto"
          >
            {openToWork && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-red-primary/35 bg-[#111112] text-xs font-mono tracking-wider uppercase text-white mb-6 self-start">
                <span className="w-2 h-2 rounded-full bg-red-bright" aria-hidden="true" />
                <span>Available for Freelance</span>
              </div>
            )}

            <nav className="flex flex-col space-y-2.5" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-xl font-display uppercase tracking-widest py-2 border-b border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded ${
                    activeSection === link.href.substring(1) ? 'text-red-bright font-black' : 'text-[#C4C4CC]'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-white/10 text-xs font-mono text-[#B4B4BC]">
              Ashwin Sanjay R • Chennai, India
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
