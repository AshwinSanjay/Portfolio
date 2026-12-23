import React, { useRef, useState, useEffect } from 'react';
import {
  Award,
  ExternalLink,
  X,
  ZoomIn,
  Calendar,
  Download,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { useMotionPreference } from '../../context/MotionContext';
import { useSectionReveal, createStaggerReveal } from '../../animations/useSectionReveal';
import { resolveMediaUrl } from '../../services/api';

const DEFAULT_CERTIFICATES = [
  {
    _id: 'cert_1',
    title: 'Web Development Fundamentals',
    fullTitle: 'IBM SkillsBuild – Web Development Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Jul 08, 2026',
    image: '/assets/certificates/web-development-fundamentals.png',
    pdfUrl: '/assets/certificates/web-development-fundamentals.pdf',
    credentialUrl: 'https://www.credly.com/badges/fa8fd861-732c-4eb8-9f58-9e6e0f99a11c',
  },
  {
    _id: 'cert_2',
    title: 'Cybersecurity Fundamentals',
    fullTitle: 'IBM SkillsBuild – Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Jul 08, 2026',
    image: '/assets/certificates/cybersecurity-fundamentals.png',
    pdfUrl: '/assets/certificates/cybersecurity-fundamentals.pdf',
    credentialUrl: 'https://www.credly.com/badges/d69bcaab-d957-48e4-8606-00897f0afd6f',
  },
  {
    _id: 'cert_3',
    title: 'Cloud Computing Fundamentals',
    fullTitle: 'IBM SkillsBuild – Cloud Computing Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Jul 14, 2026',
    image: '/assets/certificates/cloud-computing-fundamentals.png',
    pdfUrl: '/assets/certificates/cloud-computing-fundamentals.pdf',
    credentialUrl: 'https://www.credly.com/badges/cdde4e5e-054c-4f18-875e-c231ab0686a1',
  },
];

export const CertificatesSection = ({ certificates = [] }) => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const { motionEnabled } = useMotionPreference();
  const [previewIdx, setPreviewIdx] = useState(null);

  const certList = certificates.length > 0 ? certificates : DEFAULT_CERTIFICATES;
  const previewCert = previewIdx !== null ? certList[previewIdx] : null;

  useEffect(() => {
    if (previewIdx === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreviewIdx(null);
      } else if (e.key === 'ArrowRight') {
        setPreviewIdx((prev) => (prev === null ? null : (prev + 1) % certList.length));
      } else if (e.key === 'ArrowLeft') {
        setPreviewIdx((prev) =>
          prev === null ? null : (prev - 1 + certList.length) % certList.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewIdx, certList.length]);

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

      const cards = gridRef.current?.querySelectorAll('.cert-card');
      if (cards && cards.length > 0) {
        createStaggerReveal(cards, {
          y: 20,
          x: 10,
          scale: 0.97,
          duration: 0.5,
          stagger: 0.08,
          trigger: gridRef.current,
          start: 'top 88%',
        });
      }
    },
    [certList.length]
  );

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="relative py-14 sm:py-24 lg:py-28 bg-[#050505] overflow-hidden border-t border-white/5"
    >
      {/* Background Atmosphere */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] bg-red-primary/10 blur-[150px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: 06 // CERTIFICATIONS */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-3 sm:gap-4"
        >
          <div>
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-red-bright block mb-1.5 sm:mb-2">
              06 // CERTIFICATIONS
            </span>
            <h2
              className="text-3xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-wider text-white leading-none"
              style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
            >
              Certifications
            </h2>
            <div className="h-[2px] w-28 bg-gradient-to-r from-red-primary to-transparent mt-2 shadow-[0_0_12px_#D90F1E]" />
          </div>

          <p className="text-xs sm:text-sm text-[#B4B4BC] max-w-md font-body leading-relaxed">
            Verified IBM SkillsBuild credentials — tap any certificate for full preview or Credly verification.
          </p>
        </div>

        {/* 3-Column Certificate Showcase Grid (Compact Row Cards on Mobile, Full Cards on Desktop) */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-7">
          {certList.map((cert, idx) => {
            const key = cert._id || String(idx);
            const hasImage = Boolean(cert.image && cert.image.trim());

            return (
              <div key={key} className="cert-card h-full">
                <article
                  onClick={() => setPreviewIdx(idx)}
                  className="group interactive-card relative h-full w-full text-left overflow-hidden rounded-xl sm:rounded-2xl bg-[#0D0D0F] border border-white/10 p-3.5 sm:p-5 flex flex-col justify-between shadow-[0_14px_36px_rgba(0,0,0,0.65)] cursor-pointer"
                >
                  {/* Top Crimson Rim Line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-primary via-red-bright to-transparent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  />
                  {/* Corner Ambient Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-36 h-36 rounded-full bg-red-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="relative z-10 w-full flex sm:block items-center gap-3.5">
                    {/* Certificate Thumbnail Preview (Compact Mini-Card on Mobile, Full 4:3 on Desktop) */}
                    {hasImage && (
                      <div
                        data-cursor="view"
                        className="w-24 sm:w-full shrink-0 sm:mb-4 rounded-lg sm:rounded-xl overflow-hidden border border-white/15 group-hover:border-red-primary/50 bg-[#070709] aspect-[4/3] relative transition-colors"
                      >
                        <img
                          src={resolveMediaUrl(cert.image)}
                          alt={cert.fullTitle || `${cert.issuer} – ${cert.title}`}
                          loading="lazy"
                          className="w-full h-full object-contain p-1 sm:p-1.5 group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                        <span className="hidden sm:inline-flex absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-black/85 border border-red-primary/40 text-[11px] font-mono uppercase tracking-wider text-white items-center gap-1.5 shadow-lg opacity-90 group-hover:opacity-100 group-hover:bg-red-primary transition-all">
                          <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Preview</span>
                        </span>
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      {/* Issuer & Number */}
                      <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2.5">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-red-primary/15 border border-red-primary/35 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-red-bright font-semibold">
                          <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                          <span>{cert.issuer}</span>
                        </span>
                        <span className="text-[11px] sm:text-xs font-mono text-[#B4B4BC] group-hover:text-red-bright transition-colors">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Certificate Title */}
                      <h3 className="font-display text-lg sm:text-2xl font-black uppercase tracking-wide text-[#F5F5F5] group-hover:text-white transition-colors leading-tight">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  {/* Footer Metadata & Actions */}
                  <div className="relative z-10 w-full mt-3 sm:mt-4 pt-2.5 sm:pt-3.5 border-t border-white/10 group-hover:border-red-primary/30 transition-colors flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-mono text-[#B4B4BC]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-red-bright" aria-hidden="true" />
                      <span>{cert.date || 'Verified'}</span>
                    </span>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewIdx(idx);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 hover:bg-red-primary border border-white/10 hover:border-red-bright text-[11px] uppercase tracking-wider text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
                      >
                        <ZoomIn className="w-3 h-3" aria-hidden="true" />
                        <span>View</span>
                      </button>

                      {cert.credentialUrl && cert.credentialUrl !== '#' && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-red-bright hover:text-white transition-colors"
                        >
                          <span>Credly</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* High-Resolution Certificate Lightbox Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          onClick={() => setPreviewIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0E0E11] border border-white/15 rounded-2xl overflow-hidden shadow-crimson-glow-lg flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#121216] border-b border-white/10">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-red-bright">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{previewCert.issuer}</span>
                  {previewCert.date && (
                    <>
                      <span className="text-white/25">•</span>
                      <span className="text-[#C4C4CC]">Issued {previewCert.date}</span>
                    </>
                  )}
                </div>
                <h3
                  id="cert-lightbox-title"
                  className="text-base sm:text-xl font-display font-black uppercase tracking-wide text-white truncate mt-0.5"
                >
                  {previewCert.fullTitle || previewCert.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline text-xs font-mono text-[#B4B4BC] mr-1">
                  0{(previewIdx ?? 0) + 1} / 0{certList.length}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewIdx(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-full bg-white/5 hover:bg-red-primary text-white border border-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Certificate Image Stage with Prev/Next Controls */}
            <div className="relative bg-[#060608] p-4 sm:p-6 flex items-center justify-center">
              {certList.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setPreviewIdx((prev) => (prev - 1 + certList.length) % certList.length)
                  }
                  aria-label="Previous certificate"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/80 hover:bg-red-primary text-white border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              )}

              {previewCert.image ? (
                <img
                  src={resolveMediaUrl(previewCert.image)}
                  alt={previewCert.fullTitle || previewCert.title}
                  className="max-h-[66vh] w-auto object-contain rounded-lg shadow-[0_18px_50px_rgba(0,0,0,0.85)] border border-white/10"
                />
              ) : null}

              {certList.length > 1 && (
                <button
                  type="button"
                  onClick={() => setPreviewIdx((prev) => (prev + 1) % certList.length)}
                  aria-label="Next certificate"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/80 hover:bg-red-primary text-white border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-[#121216] border-t border-white/10">
              <span className="text-xs font-mono text-[#B4B4BC]">
                Tip: Use ← / → arrow keys to switch certificates
              </span>

              <div className="flex flex-wrap items-center gap-3">
                {previewCert.pdfUrl && (
                  <a
                    href={resolveMediaUrl(previewCert.pdfUrl)}
                    download
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-wider text-white transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-red-bright" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                )}

                {previewCert.credentialUrl && previewCert.credentialUrl !== '#' && (
                  <a
                    href={previewCert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-primary hover:bg-red-bright text-xs font-mono uppercase tracking-wider font-bold text-white shadow-[0_0_18px_rgba(217,15,30,0.4)] transition-colors"
                  >
                    <span>Verify on Credly</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
