import React, { useState, useRef } from 'react';
import { ArrowRight, Calendar, Users, Layers, CheckCircle2, Info, ExternalLink } from 'lucide-react';
import { Github } from '../ui/SocialIcons';
import { ProjectModal } from '../ui/ProjectModal';
import { trackAnalytics, resolveMediaUrl } from '../../services/api';
import { stopLenis, startLenis } from '../../animations/useLenis';
import { useMotionPreference } from '../../context/MotionContext';
import { useSectionReveal, createStaggerReveal } from '../../animations/useSectionReveal';

const DEFAULT_PROJECTS = [
  {
    _id: 'pr_1',
    title: 'Blood Management System',
    slug: 'blood-management-system',
    projectType: 'College Group Project',
    dates: 'January 2026–April 2026',
    shortDesc:
      'A web application to simplify donor registration, blood availability tracking, and blood request management.',
    objective:
      'A web application to simplify donor registration, blood availability tracking, and blood request management.',
    contribution:
      'Collaborated with team members, contributed to the frontend using HTML and CSS, and worked with the team to integrate the frontend with the PHP application.',
    outcome:
      'Completed a functional group project and gained frontend development and teamwork experience.',
    longDesc:
      'A college group project built to simplify donor registration, blood availability tracking, and blood request management. Contributed to the frontend interface using HTML and CSS and collaborated with team members to integrate the frontend with the PHP backend.',
    techStack: ['PHP', 'HTML', 'CSS'],
    category: 'College Group Project',
    liveUrl: '',
    githubUrl: '',
    featured: true,
  },
];

// Clean illustrative schematic for the Blood Management System (no fake stock photos)
const BloodSystemSchematic = ({ selectedModule, onSelectModule }) => (
  <div className="relative h-full min-h-[220px] sm:min-h-[260px] w-full bg-[#0A0A0D] p-4 sm:p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
    <div
      className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(217,15,30,0.2),transparent_65%)] pointer-events-none"
      aria-hidden="true"
    />

    <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
      <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4C4CC]">
        System Modules
      </span>
      <span className="px-2.5 py-0.5 rounded bg-red-primary/15 border border-red-primary/35 text-[10px] font-mono uppercase text-red-bright">
        PHP • HTML • CSS
      </span>
    </div>

    <div className="relative z-10 my-6 space-y-3">
      {[
        {
          step: '01',
          title: 'Donor Registration',
          desc: 'Structured registration flow for recording donor details and blood group.',
        },
        {
          step: '02',
          title: 'Availability Tracking',
          desc: 'Centralized view to track available blood units across blood groups.',
        },
        {
          step: '03',
          title: 'Request Management',
          desc: 'Frontend interface integrated with PHP for submitting and tracking requests.',
        },
      ].map((mod) => {
        const isSelected = selectedModule === mod.step;
        return (
          <div key={mod.step} className="schematic-module-item">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectModule(mod.step);
              }}
              aria-pressed={isSelected}
              data-selected={isSelected ? 'true' : 'false'}
              className="group/mod interactive-card w-full text-left p-3.5 rounded-xl bg-[#121216] border border-white/10 flex items-start gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
            >
              <span className="font-mono text-xs font-bold text-red-bright pt-0.5 group-hover/mod:scale-110 transition-transform">
                {mod.step}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white group-hover/mod:text-red-bright transition-colors">
                  {mod.title}
                </p>
                <p className="text-xs text-[#B4B4BC] mt-0.5 leading-relaxed">{mod.desc}</p>
              </div>
            </button>
          </div>
        );
      })}
    </div>

    <div className="relative z-10 flex items-center gap-2 text-xs font-mono text-[#B4B4BC] pt-3 border-t border-white/10">
      <Info className="w-3.5 h-3.5 text-red-bright shrink-0" aria-hidden="true" />
      <span>College Group Project • Not publicly hosted</span>
    </div>
  </div>
);

const GenericProjectVisual = ({ project }) => (
  <div className="relative h-full min-h-[260px] w-full bg-[#0A0A0D] p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
    <div
      className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(217,15,30,0.2),transparent_65%)] pointer-events-none"
      aria-hidden="true"
    />
    <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
      <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4C4CC]">
        Project Snapshot
      </span>
      <span className="px-2.5 py-0.5 rounded bg-red-primary/15 border border-red-primary/35 text-[10px] font-mono uppercase text-red-bright">
        {project.category || project.projectType || 'Project'}
      </span>
    </div>

    <div className="relative z-10 my-6 space-y-3">
      <p className="text-sm text-[#E5E5EC] font-body leading-relaxed">
        {project.longDesc || project.shortDesc || project.objective}
      </p>
      {project.techStack && project.techStack.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded bg-[#121216] border border-white/10 text-xs font-mono text-[#D4D4DC]"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>

    <div className="relative z-10 flex items-center gap-2 text-xs font-mono text-[#B4B4BC] pt-3 border-t border-white/10">
      <Info className="w-3.5 h-3.5 text-red-bright shrink-0" aria-hidden="true" />
      <span>{project.dates || project.projectType || 'Featured Portfolio Work'}</span>
    </div>
  </div>
);

export const ProjectsSection = ({ projects = [] }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedTool, setSelectedTool] = useState(null);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const { motionEnabled } = useMotionPreference();

  const projectList = projects.length > 0 ? projects : DEFAULT_PROJECTS;

  const handleOpenModal = (project) => {
    stopLenis();
    setSelectedProject(project);
    trackAnalytics({ type: 'projectClick', projectSlug: project.slug });
  };

  const handleCloseModal = () => {
    startLenis();
    setSelectedProject(null);
  };

  useSectionReveal(
    sectionRef,
    motionEnabled,
    () => {
      createStaggerReveal(headerRef.current, {
        y: 20,
        duration: 0.55,
        trigger: sectionRef.current,
        start: 'top 88%',
      });

      const cards = sectionRef.current?.querySelectorAll('.project-showcase-card');
      if (cards && cards.length > 0) {
        createStaggerReveal(cards, {
          y: 24,
          scale: 0.98,
          duration: 0.6,
          stagger: 0.1,
          trigger: cards[0],
          start: 'top 88%',
        });

        cards.forEach((card) => {
          const detailItems = card.querySelectorAll('.project-detail-item');
          const modules = card.querySelectorAll('.schematic-module-item');
          createStaggerReveal(detailItems, {
            y: 12,
            duration: 0.45,
            stagger: 0.05,
            delay: 0.08,
            trigger: card,
            start: 'top 86%',
          });
          createStaggerReveal(modules, {
            x: 16,
            y: 10,
            duration: 0.45,
            stagger: 0.08,
            delay: 0.12,
            trigger: card,
            start: 'top 86%',
          });
        });
      }
    },
    [projectList.length]
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-14 sm:py-24 lg:py-28 bg-[#050505] overflow-hidden border-t border-white/5"
    >
      {/* Background Ambience */}
      <div
        className="absolute left-1/4 top-1/3 w-[420px] h-[420px] bg-red-primary/10 blur-[150px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Constrained Desktop Reading Width (~1120px) */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: 05 // PROJECTS */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-3 sm:gap-4">
          <div>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-red-bright block mb-1.5 sm:mb-2">
              05 // FEATURED WORK
            </span>
            <h2
              className="text-3xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-wider text-white leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
            >
              Projects
            </h2>
            <div className="h-[2px] w-28 bg-gradient-to-r from-red-primary to-transparent mt-2 shadow-[0_0_12px_#D90F1E]" />
          </div>

          <p className="text-sm text-[#B4B4BC] font-body max-w-md">
            Full-stack and web development builds demonstrating clean frontend implementation and backend integration.
          </p>
        </div>

        {/* Compact Responsive Showcase */}
        <div className="space-y-8">
          {projectList.map((project, idx) => {
            const cardKey = project._id || project.slug || String(idx);
            const isCardSelected = selectedCardId === cardKey;
            return (
              <div key={cardKey} className="project-showcase-card">
                <article
                  onClick={(e) => {
                    if (e.target.closest('button, a')) return;
                    setSelectedCardId((prev) => (prev === cardKey ? null : cardKey));
                  }}
                  data-selected={isCardSelected ? 'true' : 'false'}
                  className="group interactive-card relative rounded-2xl overflow-hidden bg-[#0D0D0F] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.75)] cursor-pointer"
                >
                  {/* Top Rim Accent & Subtle Hover Sheen */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-primary via-red-bright to-transparent origin-left transition-transform duration-300 z-20 ${
                      isCardSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full bg-red-primary/15 blur-3xl transition-opacity duration-300 ${
                      isCardSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
                {/* Left Column: Project Details */}
                <div className="project-details-col lg:col-span-7 p-4 sm:p-8 flex flex-col justify-between space-y-4 sm:space-y-6">
                  <div className="space-y-3 sm:space-y-4">
                    {/* Metadata Badges */}
                    <div className="project-detail-item flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-mono">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full bg-red-primary/15 border border-red-primary/35 text-red-bright font-semibold uppercase">
                        <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                        <span>{project.projectType || project.category || 'College Group Project'}</span>
                      </span>
                      {project.dates && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full bg-white/5 border border-white/10 text-[#D4D4DC]">
                          <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-bright" aria-hidden="true" />
                          <span>{project.dates}</span>
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3
                      className="project-detail-item font-display text-2xl sm:text-4xl font-black uppercase text-white group-hover:text-red-bright transition-colors tracking-wide leading-tight"
                      style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
                    >
                      {project.title}
                    </h3>

                    {/* Objective */}
                    <div className="project-detail-item space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#B4B4BC] block">
                        Objective
                      </span>
                      <p className="text-xs sm:text-base text-[#E5E5EC] font-body leading-relaxed">
                        {project.objective || project.shortDesc}
                      </p>
                    </div>

                    {/* Contribution (Desktop/Tablet only — full details in Summary modal on mobile) */}
                    {project.contribution && (
                      <div className="project-detail-item hidden sm:block space-y-1">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-[#B4B4BC] block">
                          Contribution
                        </span>
                        <p className="text-sm text-[#C4C4CC] font-body leading-relaxed">
                          {project.contribution}
                        </p>
                      </div>
                    )}

                    {/* Outcome (Desktop/Tablet only) */}
                    {project.outcome && (
                      <div className="project-detail-item hidden sm:flex items-start gap-2 pt-1 text-sm text-[#D4D4DC] font-body">
                        <CheckCircle2 className="w-4 h-4 text-red-bright shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{project.outcome}</span>
                      </div>
                    )}
                  </div>

                  {/* Tools & Action */}
                  <div className="project-detail-item pt-3.5 sm:pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Layers className="w-4 h-4 text-red-bright mr-1" aria-hidden="true" />
                      {(project.techStack || []).map((tech) => {
                        const isToolSelected = selectedTool === tech;
                        return (
                          <button
                            key={tech}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTool((prev) => (prev === tech ? null : tech));
                            }}
                            aria-pressed={isToolSelected}
                            data-selected={isToolSelected ? 'true' : 'false'}
                            className="interactive-pill px-3 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright cursor-pointer"
                          >
                            {tech}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl && project.liveUrl !== '#' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="interactive-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs uppercase tracking-wider"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-red-bright" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubUrl && project.githubUrl !== '#' && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="interactive-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs uppercase tracking-wider"
                        >
                          <Github className="w-3.5 h-3.5 text-red-bright" aria-hidden="true" />
                          <span>Code</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleOpenModal(project)}
                        className="group/btn interactive-pill relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-red-primary hover:bg-red-bright text-white font-display text-xs font-bold uppercase tracking-wider shadow-[0_0_18px_rgba(217,15,30,0.35)] hover:shadow-[0_0_28px_rgba(255,31,45,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                        />
                        <span className="relative z-10">Project Summary</span>
                        <ArrowRight className="relative z-10 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Uploaded Project Image or Module Schematic (Desktop; compact on mobile only if image exists) */}
                <div
                  className={`project-visual-panel lg:col-span-5 ${
                    project.thumbnail && project.thumbnail.trim() ? 'block' : 'hidden lg:block'
                  }`}
                  data-cursor="view"
                >
                  {project.thumbnail && project.thumbnail.trim() ? (
                    <div className="relative h-full min-h-[260px] w-full bg-[#0A0A0D] border-t lg:border-t-0 lg:border-l border-white/10 overflow-hidden group/img">
                      <img
                        src={resolveMediaUrl(project.thumbnail)}
                        alt={project.title}
                        className="w-full h-full min-h-[260px] max-h-[420px] object-cover group-hover/img:scale-[1.03] transition-transform duration-500"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/85 via-transparent to-black/20"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-mono text-white/90">
                        <span className="px-2.5 py-1 rounded bg-black/70 border border-white/15 backdrop-blur-sm">
                          {project.projectType || project.category || 'Project Preview'}
                        </span>
                        {project.dates && (
                          <span className="px-2.5 py-1 rounded bg-black/70 border border-white/15 backdrop-blur-sm text-[#D4D4DC]">
                            {project.dates}
                          </span>
                        )}
                      </div>
                    </div>
                  ) : project.slug === 'blood-management-system' ||
                    (project.title || '').toLowerCase().includes('blood management') ? (
                    <BloodSystemSchematic
                      selectedModule={selectedModule}
                      onSelectModule={(step) =>
                        setSelectedModule((prev) => (prev === step ? null : step))
                      }
                    />
                  ) : (
                    <GenericProjectVisual project={project} />
                  )}
                </div>
              </div>
              </article>
            </div>
          );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={handleCloseModal} />
      )}
    </section>
  );
};
