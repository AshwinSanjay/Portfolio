import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Tag, CheckCircle2, Info, ExternalLink } from 'lucide-react';
import { Github } from './SocialIcons';
import { resolveMediaUrl } from '../../services/api';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl bg-[#111112] border border-white/15 rounded-2xl overflow-hidden shadow-crimson-glow-lg z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="relative p-6 sm:p-8 bg-gradient-to-br from-[#180709] via-[#111112] to-[#0B0B0D] border-b border-white/10">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project summary"
              className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white/85 hover:text-white hover:bg-red-primary transition-colors border border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-red-primary/20 border border-red-primary/40 text-red-bright font-semibold">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                {project.projectType || project.category || 'College Group Project'}
              </span>
              {project.dates && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-[#D4D4DC]">
                  <Calendar className="w-3.5 h-3.5 text-red-bright" aria-hidden="true" />
                  {project.dates}
                </span>
              )}
            </div>

            <h2
              id="project-modal-title"
              className="text-2xl sm:text-4xl font-display font-black tracking-wide text-white uppercase pr-10"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
            >
              {project.title}
            </h2>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
            {project.thumbnail && project.thumbnail.trim() && (
              <div className="rounded-xl overflow-hidden border border-white/10 bg-black/50 max-h-64">
                <img
                  src={resolveMediaUrl(project.thumbnail)}
                  alt={project.title}
                  className="w-full h-full max-h-64 object-cover"
                />
              </div>
            )}

            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#B4B4BC] mb-1.5">
                Objective
              </h3>
              <p className="text-[#F5F5F5] leading-relaxed text-sm sm:text-base font-body">
                {project.objective || project.shortDesc}
              </p>
            </div>

            {project.contribution && (
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#B4B4BC] mb-1.5">
                  Contribution
                </h3>
                <p className="text-[#D4D4DC] leading-relaxed text-sm sm:text-base font-body">
                  {project.contribution}
                </p>
              </div>
            )}

            {project.outcome && (
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#B4B4BC] mb-1.5">
                  Outcome
                </h3>
                <p className="text-[#D4D4DC] leading-relaxed text-sm sm:text-base font-body flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-bright shrink-0 mt-1" aria-hidden="true" />
                  <span>{project.outcome}</span>
                </p>
              </div>
            )}

            {project.techStack && project.techStack.length > 0 && (
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#B4B4BC] mb-2.5 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-red-bright" aria-hidden="true" /> Tools Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-white font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {(project.liveUrl && project.liveUrl !== '#') || (project.githubUrl && project.githubUrl !== '#') ? (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-primary hover:bg-red-bright text-white text-xs font-mono uppercase font-bold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}
                {project.githubUrl && project.githubUrl !== '#' && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-mono uppercase font-bold transition-colors"
                  >
                    <Github className="w-4 h-4 text-red-bright" aria-hidden="true" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-[#B4B4BC] flex items-center gap-2">
                <Info className="w-4 h-4 text-red-bright shrink-0" aria-hidden="true" />
                <span>Live demo and public repository links are not available for this project.</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
