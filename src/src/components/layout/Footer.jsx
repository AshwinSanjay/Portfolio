import React from 'react';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { Github, Linkedin } from '../ui/SocialIcons';
import { scrollTo } from '../../animations/useLenis';

export const Footer = ({ settings }) => {
  const name = settings?.name || 'Ashwin Sanjay R';
  const socials = settings?.socials || {};
  const email = socials.email || 'ashwinsanjaym22@gmail.com';
  const phone = settings?.phone || '+91 9342011411';

  const handleBackToTop = (e) => {
    e.preventDefault();
    scrollTo(0, { updateHash: true });
  };

  return (
    <footer className="relative z-20 bg-[#050505] text-[#B4B4BC] font-body pt-10 pb-8 sm:pt-16 sm:pb-12 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 pb-8 sm:pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-3.5 sm:space-y-4">
            <button
              type="button"
              onClick={handleBackToTop}
              className="flex flex-col items-start text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded"
            >
              <span
                className="font-display text-2xl sm:text-4xl font-black text-red-primary tracking-wider leading-none hover:text-red-bright transition-colors"
                style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
              >
                {name}
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E5E5EC] mt-1">
                Freelance Full Stack Developer • MERN &amp; MySQL
              </span>
            </button>

            <p className="text-xs sm:text-sm max-w-md text-[#B4B4BC] leading-relaxed">
              Independent full-stack developer building custom React, Node.js, Express, MongoDB, and MySQL web applications for startups and businesses.
            </p>

            {/* Verified Social & Contact Links */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-[#0D0D0F] flex items-center justify-center text-white/85 hover:text-white hover:border-red-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-[#0D0D0F] flex items-center justify-center text-white/85 hover:text-white hover:border-red-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={`mailto:${email}`}
                aria-label="Send Email"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-[#0D0D0F] flex items-center justify-center text-white/85 hover:text-white hover:border-red-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                aria-label="Call Phone Number"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-[#0D0D0F] flex items-center justify-center text-white/85 hover:text-white hover:border-red-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono uppercase tracking-[0.2em] text-white text-xs font-bold mb-3 sm:mb-4">
              Sections
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-xs font-mono tracking-wider uppercase text-[#B4B4BC]">
              {[
                { id: '#home', label: '01 // Home' },
                { id: '#about', label: '02 // About' },
                { id: '#services', label: '03 // Services' },
                { id: '#skills', label: '04 // Skills' },
                { id: '#projects', label: '05 // Projects' },
                { id: '#certificates', label: '06 // Certificates' },
                { id: '#education', label: '07 // Education' },
                { id: '#contact', label: '08 // Contact' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id, { updateHash: true })}
                    className="hover:text-red-bright transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Return to Top */}
          <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-end justify-between gap-4">
            <button
              type="button"
              onClick={handleBackToTop}
              className="group flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full border border-white/15 bg-[#0D0D0F] text-[11px] sm:text-xs font-mono tracking-widest uppercase text-white hover:border-red-primary hover:text-red-bright transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
            >
              <span>Return to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-red-bright" aria-hidden="true" />
            </button>

            <div className="text-right">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#B4B4BC] block">
                Languages
              </span>
              <span className="text-xs font-mono text-white">
                Tamil &amp; English
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-[11px] sm:text-xs text-[#B4B4BC] font-mono gap-2 sm:gap-3">
          <p>© {new Date().getFullYear()} Ashwin Sanjay R. All rights reserved.</p>
          <span>Built with React.js, Node.js, Express, Tailwind CSS &amp; GSAP</span>
        </div>
      </div>
    </footer>
  );
};
