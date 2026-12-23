import React, { useState, useEffect } from 'react';
import { scrollTo } from '../../animations/useLenis';

const sections = [
  { id: 'home', num: '01', label: 'HOME' },
  { id: 'about', num: '02', label: 'ABOUT' },
  { id: 'services', num: '03', label: 'SERVICES' },
  { id: 'skills', num: '04', label: 'SKILLS' },
  { id: 'projects', num: '05', label: 'PROJECTS' },
  { id: 'certificates', num: '06', label: 'CERTIFICATIONS' },
  { id: 'education', num: '07', label: 'EDUCATION' },
  { id: 'contact', num: '08', label: 'CONTACT' },
];

export const NumericSectionHUD = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveIdx(sections.length - 1);
        return;
      }

      const threshold = window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          setActiveIdx(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Section Index Navigation"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-end space-y-3.5 select-none pointer-events-auto"
    >
      <div className="text-[10px] font-mono text-[#B4B4BC] tracking-[0.22em] uppercase mb-1">
        INDEX
      </div>
      {sections.map((sec, idx) => {
        const isActive = activeIdx === idx;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(`#${sec.id}`, { updateHash: true })}
            className="group flex items-center gap-2.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded px-1"
            aria-label={`Jump to section ${sec.num}: ${sec.label}`}
          >
            <span
              className={`text-[10px] font-mono tracking-widest uppercase transition-opacity duration-300 ${
                isActive ? 'text-red-bright opacity-100 font-bold' : 'text-[#B4B4BC] opacity-0 group-hover:opacity-100'
              }`}
            >
              {sec.label}
            </span>

            <span
              className={`font-mono text-xs transition-colors duration-300 ${
                isActive ? 'text-red-bright font-black' : 'text-[#8E8E98] group-hover:text-white'
              }`}
            >
              {sec.num}
            </span>

            <span
              className={`h-[1.5px] transition-all duration-300 ${
                isActive
                  ? 'w-6 bg-red-bright shadow-[0_0_8px_#FF1F2D]'
                  : 'w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-white/70'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
};
