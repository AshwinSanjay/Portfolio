import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Award, Calendar } from 'lucide-react';

export const CertificateLightbox = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative max-w-3xl w-full bg-[#111112] border border-white/10 rounded-2xl overflow-hidden shadow-crimson-glow-lg z-10 p-6 flex flex-col items-center"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-red-primary text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-full rounded-xl overflow-hidden border border-white/10 mb-5 bg-black/60">
            <img
              src={certificate.image}
              alt={certificate.title}
              className="w-full max-h-[500px] object-contain mx-auto"
            />
          </div>

          <div className="w-full text-left">
            <div className="flex items-center gap-2 text-red-bright text-xs font-semibold uppercase tracking-widest mb-1">
              <Award className="w-4 h-4" /> {certificate.issuer}
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white uppercase mb-2">
              {certificate.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-[#9A9A9F]">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Issued: {certificate.date}
              </span>
              {certificate.credentialUrl && certificate.credentialUrl !== '#' && (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary py-2 px-5 text-xs flex items-center gap-1.5"
                >
                  Verify Credential <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

