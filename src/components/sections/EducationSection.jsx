import React, { useRef, useState } from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { useMotionPreference } from '../../context/MotionContext';
import { useSectionReveal, createStaggerReveal } from '../../animations/useSectionReveal';

const DEFAULT_EDUCATION = [
  {
    _id: 'edu_2',
    type: 'education',
    title: 'HSC (Higher Secondary Certificate)',
    institution: 'Higher Secondary School, Besant Nagar',
    year: '2021–2023',
    location: 'Chennai, India',
    description:
      'Completed Higher Secondary Certificate (HSC) at Besant Nagar.',
  },
  {
    _id: 'edu_1',
    type: 'education',
    title: 'Degree — Bachelor of Computer Application (BCA)',
    institution: 'Jeppaiaar College of Arts and Science',
    affiliation: 'Affiliated to the University of Madras',
    year: '2023–2026',
    location: 'Chennai, India',
    description:
      'Undergraduate degree in Computer Application covering programming fundamentals, full-stack web development, relational and NoSQL databases, and software engineering concepts.',
  },
];

export const EducationSection = ({ education = [] }) => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const spineLineRef = useRef(null);
  const timelineContainerRef = useRef(null);
  const { motionEnabled } = useMotionPreference();
  const [selectedEdu, setSelectedEdu] = useState(null);

  const items = education.length > 0 ? education : DEFAULT_EDUCATION;

  useSectionReveal(
    sectionRef,
    motionEnabled,
    (gsap) => {
      createStaggerReveal(headerRef.current, {
        y: 20,
        duration: 0.55,
        trigger: sectionRef.current,
        start: 'top 88%',
      });

      if (spineLineRef.current && timelineContainerRef.current) {
        gsap.fromTo(
          spineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: 'top center',
            duration: 0.9,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: timelineContainerRef.current,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }

      const rows = timelineContainerRef.current?.querySelectorAll('.timeline-milestone-row');
      rows?.forEach((row) => {
        const node = row.querySelector('.timeline-node');
        const card = row.querySelector('.timeline-card');

        if (node) {
          createStaggerReveal(node, {
            y: 0,
            scale: 0.7,
            duration: 0.4,
            ease: 'back.out(1.6)',
            trigger: row,
            start: 'top 88%',
          });
        }

        if (card) {
          createStaggerReveal(card, {
            x: 20,
            y: 16,
            duration: 0.55,
            trigger: row,
            start: 'top 88%',
          });
        }
      });
    },
    [items.length]
  );

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative py-14 sm:py-24 lg:py-28 bg-[#050505] overflow-hidden border-t border-white/5"
    >
      {/* Background Red Ambient Glow */}
      <div
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-red-primary/10 blur-[150px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: 07 // EDUCATION */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-14 gap-2.5 sm:gap-4">
          <div>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-red-bright block mb-1.5 sm:mb-2">
              07 // EDUCATION
            </span>
            <h2
              className="text-3xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-wider text-white leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
            >
              Education
            </h2>
            <div className="h-[2px] w-28 bg-gradient-to-r from-red-primary to-transparent mt-2 shadow-[0_0_12px_#D90F1E]" />
          </div>

          <p className="text-xs sm:text-sm text-[#B4B4BC] max-w-md font-body leading-relaxed">
            Academic progression leading up to a Bachelor of Computer Application (BCA) in Chennai.
          </p>
        </div>

        {/* Progressive Timeline */}
        <div ref={timelineContainerRef} className="relative max-w-4xl mx-auto py-2 sm:py-4">
          {/* Vertical Spine */}
          <div className="absolute left-3 sm:left-6 top-0 bottom-0 w-[2px] bg-white/10" aria-hidden="true">
            <div
              ref={spineLineRef}
              className="w-full h-full bg-gradient-to-b from-red-bright via-red-primary to-red-deep shadow-[0_0_10px_#FF1F2D]"
            />
          </div>

          <div className="space-y-4 sm:space-y-10">
            {items.map((item, index) => {
              const period =
                item.year ||
                (item.startYear && item.endYear && item.startYear !== item.endYear
                  ? `${item.startYear}–${item.endYear}`
                  : item.startYear || '');

              const key = item._id || String(index);
              const isSelected = selectedEdu === key;

              return (
                <div
                  key={key}
                  className="timeline-milestone-row relative pl-8 sm:pl-16"
                >
                  {/* Node Marker */}
                  <div
                    className={`timeline-node absolute left-3 sm:left-6 top-4 sm:top-6 -translate-x-1/2 z-10 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#050505] border-2 border-red-bright flex items-center justify-center transition-all duration-200 ${
                      isSelected
                        ? 'scale-110 bg-red-primary/20 shadow-[0_0_22px_#FF1F2D]'
                        : 'shadow-[0_0_15px_rgba(255,31,45,0.45)]'
                    }`}
                    aria-hidden="true"
                  >
                    <GraduationCap className="w-3 h-3 sm:w-4 sm:h-4 text-red-bright" />
                  </div>

                  {/* Entry Card */}
                  <button
                    type="button"
                    onClick={() => setSelectedEdu((prev) => (prev === key ? null : key))}
                    aria-pressed={isSelected}
                    data-selected={isSelected ? 'true' : 'false'}
                    className="timeline-card interactive-card group w-full text-left p-3.5 sm:p-7 rounded-xl sm:rounded-2xl bg-[#0D0D0F] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.55)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-3">
                      {period && (
                        <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-3 sm:py-1 rounded-md text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase bg-red-primary/15 border border-red-primary/35 text-red-bright">
                          <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                          <span>{period}</span>
                        </span>
                      )}

                      {item.location && (
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#B4B4BC]">
                          <MapPin className="w-3.5 h-3.5 text-red-bright" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      )}
                    </div>

                    <h3
                      className="text-lg sm:text-3xl font-black uppercase text-white group-hover:text-red-bright transition-colors tracking-wide leading-tight mb-1"
                      style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
                    >
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-base font-medium text-[#F5F5F5] font-body">
                      {item.institution}
                      {item.affiliation ? (
                        <span className="text-[#B4B4BC] font-normal"> — {item.affiliation}</span>
                      ) : null}
                    </p>

                    {item.description && (
                      <p
                        className={`${
                          isSelected ? 'block' : 'hidden sm:block'
                        } text-xs sm:text-sm text-[#B4B4BC] font-body leading-relaxed mt-2.5 sm:mt-3`}
                      >
                        {item.description}
                      </p>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
