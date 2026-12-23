import React, { useState, useRef } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
  ArrowUpRight,
  Download,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Github, Linkedin } from '../ui/SocialIcons';
import { useMagnetic } from '../../animations/useMagnetic';
import { useMotionPreference } from '../../context/MotionContext';
import { useSectionReveal, createStaggerReveal } from '../../animations/useSectionReveal';
import { resolveMediaUrl } from '../../services/api';

const SERVICE_OPTIONS = [
  'Custom Web App (MERN)',
  'Business / Portfolio Website',
  'REST API & Backend',
  'UI / Frontend & Bug Fixes',
  'Other / Consulting',
];

const TIMELINE_OPTIONS = [
  'Flexible / Let’s Discuss',
  'Quick Sprint (1–2 Weeks)',
  'Standard Build (2–4 Weeks)',
  'Full MVP (1–2+ Months)',
];

export const ContactSection = ({
  settings,
  selectedService,
  onServiceChange,
}) => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const channelsRef = useRef(null);
  const formCardRef = useRef(null);
  const submitBtnRef = useMagnetic(0.18);
  const { motionEnabled } = useMotionPreference();
  const [locationSelected, setLocationSelected] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: SERVICE_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[0],
    subject: '',
    message: '',
    honeypot: '',
  });

  const activeService = selectedService || formData.service;

  const [status, setStatus] = useState({
    opened: false,
    error: null,
    draftInfo: null,
  });
  const [copied, setCopied] = useState(false);

  const socials = settings?.socials || {};
  const email = socials.email || 'ashwinsanjaym22@gmail.com';
  const phone = settings?.phone || '+91 9342011411';
  const location = settings?.location || 'Chennai, India';
  const cvUrl = resolveMediaUrl(settings?.cvUrl || '/assets/Ashwin_Sanjay_Resume.pdf');

  useSectionReveal(sectionRef, motionEnabled, () => {
    createStaggerReveal(headerRef.current, {
      y: 20,
      duration: 0.55,
      trigger: sectionRef.current,
      start: 'top 88%',
    });

    createStaggerReveal([channelsRef.current, formCardRef.current], {
      y: 22,
      scale: 0.98,
      duration: 0.6,
      stagger: 0.12,
      trigger: channelsRef.current,
      start: 'top 88%',
    });
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'service' && onServiceChange) {
      onServiceChange(value);
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.honeypot) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedBrief = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedBrief) {
      setStatus({
        opened: false,
        error: 'Please complete your name, email address, and project brief before opening your email draft.',
        draftInfo: null,
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        opened: false,
        error: 'Please enter a valid email address.',
        draftInfo: null,
      });
      return;
    }

    const projectTitle = formData.subject.trim() || activeService;
    const emailSubject = `Portfolio Inquiry — ${projectTitle}`;
    const emailBody = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Service needed: ${activeService}`,
      `Estimated timeline: ${formData.timeline}`,
      `Project title: ${projectTitle}`,
      '',
      'Project brief:',
      trimmedBrief,
    ].join('\r\n');

    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    const draftInfo = {
      to: email,
      subject: emailSubject,
      body: emailBody,
      mailtoUrl,
    };

    try {
      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setCopied(false);
      setStatus({
        opened: true,
        error: null,
        draftInfo,
      });
    } catch {
      setStatus({
        opened: false,
        error: `Unable to open your email app automatically. Please email ${email} directly or copy your inquiry details.`,
        draftInfo,
      });
    }
  };

  const handleCopyDraft = async () => {
    if (!status.draftInfo) return;
    const plainText = `To: ${status.draftInfo.to}\nSubject: ${status.draftInfo.subject}\n\n${status.draftInfo.body}`;
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      toast.success('Inquiry details copied to clipboard!');
    } catch {
      toast.error(`Please copy and email directly to ${email}`);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-14 sm:py-24 lg:py-28 bg-[#050505] overflow-hidden border-t border-white/5"
    >
      {/* Background Ambience */}
      <div
        className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-red-primary/10 blur-[160px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: 08 // CONTACT */}
        <div ref={headerRef} className="mb-6 sm:mb-14">
          <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-red-bright block mb-1.5 sm:mb-2">
            08 // START A PROJECT
          </span>
          <h2
            className="text-3xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
            style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
          >
            Hire Me / Contact
          </h2>
          <div className="h-[2px] w-28 bg-gradient-to-r from-red-primary to-transparent mt-2 shadow-[0_0_12px_#D90F1E]" />
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Details & Verified Links */}
          <div ref={channelsRef} className="lg:col-span-5 space-y-3 sm:space-y-6">
            <p className="text-xs sm:text-base text-[#C4C4CC] font-body leading-relaxed">
              Available for freelance projects, startup MVPs, and custom web development. Share your project scope and timeline to get a quick response.
            </p>

            <div className="space-y-2.5 sm:space-y-3.5">
              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="group interactive-card p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#0D0D0F] border border-white/10 flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-red-primary/10 border border-red-primary/30 group-hover:bg-red-primary/20 group-hover:border-red-bright/60 flex items-center justify-center text-red-bright shrink-0 transition-colors">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#B4B4BC] block">
                      Email
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-red-bright transition-colors break-all">
                      {email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B4B4BC] group-hover:text-red-bright group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" aria-hidden="true" />
              </a>

              {/* Phone */}
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="group interactive-card p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#0D0D0F] border border-white/10 flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-red-primary/10 border border-red-primary/30 group-hover:bg-red-primary/20 group-hover:border-red-bright/60 flex items-center justify-center text-red-bright shrink-0 transition-colors">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#B4B4BC] block">
                      Phone
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-red-bright transition-colors">
                      {phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B4B4BC] group-hover:text-red-bright group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" aria-hidden="true" />
              </a>

              {/* Location (Desktop only to keep mobile Contact compact) */}
              <button
                type="button"
                onClick={() => setLocationSelected((prev) => !prev)}
                aria-pressed={locationSelected}
                data-selected={locationSelected ? 'true' : 'false'}
                className="hidden lg:flex group interactive-card w-full text-left p-4 rounded-2xl bg-[#0D0D0F] border border-white/10 items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 group-hover:bg-red-primary/15 group-hover:border-red-primary/40 flex items-center justify-center text-red-bright shrink-0 transition-colors">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#B4B4BC] block">
                      Location
                    </span>
                    <span className="text-sm font-semibold text-white group-hover:text-red-bright transition-colors">
                      {location}
                    </span>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full transition-all ${
                    locationSelected
                      ? 'bg-red-bright shadow-[0_0_8px_#FF1F2D] scale-110'
                      : 'bg-white/15 group-hover:bg-red-primary/70'
                  }`}
                />
              </button>
            </div>

            {/* Verified Profiles & Resume Download (Desktop only — available in Hero & Footer on mobile) */}
            <div className="hidden lg:flex pt-2 flex-wrap items-center gap-3">
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="interactive-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D0D0F] border border-white/15 text-xs font-mono uppercase tracking-wider text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="interactive-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D0D0F] border border-white/15 text-xs font-mono uppercase tracking-wider text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}
              <a
                href={cvUrl}
                download="Ashwin_Sanjay_Resume.pdf"
                className="interactive-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-primary/15 border border-red-primary/40 text-xs font-mono uppercase tracking-wider text-white hover:bg-red-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div ref={formCardRef} className="lg:col-span-7">
            <div className="p-4 sm:p-9 rounded-2xl sm:rounded-3xl bg-[#0D0D0F] border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.65)]">
              {status.opened && status.draftInfo ? (
                <div className="py-8 sm:py-10 flex flex-col items-center text-center space-y-5">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-primary/20 border-2 border-red-primary flex items-center justify-center shadow-[0_0_24px_rgba(255,31,45,0.45)]">
                    <Mail className="w-7 h-7 text-white" aria-hidden="true" />
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide leading-none"
                    style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
                  >
                    Email Draft Ready
                  </h3>
                  <p className="text-[#C4C4CC] max-w-md font-body text-xs sm:text-sm leading-relaxed">
                    Your email app should open with a draft addressed to{' '}
                    <span className="text-white font-semibold">{email}</span>. If your email app cannot be opened automatically, use the options below to send it manually.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <a
                      href={status.draftInfo.mailtoUrl}
                      className="interactive-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-primary hover:bg-red-bright text-white font-mono text-xs uppercase tracking-wider font-bold shadow-[0_0_18px_rgba(217,15,30,0.4)]"
                    >
                      <span>Open Email Draft</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="interactive-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs uppercase tracking-wider cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-red-bright" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStatus({ opened: false, error: null, draftInfo: null })}
                    className="text-xs font-mono uppercase tracking-widest text-[#B4B4BC] hover:text-white underline underline-offset-4 pt-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright rounded"
                  >
                    Edit Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-6" noValidate>
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {status.error && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-red-primary/15 border border-red-primary/50 text-[#FFD6D9] text-xs flex flex-col gap-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 text-red-bright" aria-hidden="true" />
                        <span>{status.error}</span>
                      </div>
                      {status.draftInfo && (
                        <div className="flex flex-wrap items-center gap-2 pl-6">
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-mono text-[11px] uppercase tracking-wider cursor-pointer"
                          >
                            <Copy className="w-3 h-3 text-red-bright" aria-hidden="true" />
                            <span>{copied ? 'Copied' : 'Copy Inquiry Details'}</span>
                          </button>
                          <a
                            href={`mailto:${email}`}
                            className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-red-bright hover:underline"
                          >
                            <span>Email {email}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#C4C4CC] mb-1.5 sm:mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-[#141418] border border-white/15 text-white placeholder-[#8E8E98] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:border-red-bright transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#C4C4CC] mb-1.5 sm:mb-2"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-[#141418] border border-white/15 text-white placeholder-[#8E8E98] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:border-red-bright transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#C4C4CC] mb-1.5 sm:mb-2"
                      >
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={activeService}
                        onChange={handleChange}
                        className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-[#141418] border border-white/15 text-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:border-red-bright transition-colors"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#141418] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#C4C4CC] mb-1.5 sm:mb-2"
                      >
                        Estimated Timeline
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-[#141418] border border-white/15 text-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:border-red-bright transition-colors"
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#141418] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#C4C4CC] mb-1.5 sm:mb-2"
                    >
                      Project Title / Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g., SaaS MVP Dashboard / Business Website Redesign"
                      className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-[#141418] border border-white/15 text-white placeholder-[#8E8E98] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:border-red-bright transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#C4C4CC] mb-1.5 sm:mb-2"
                    >
                      Project Brief *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your goals, key features, budget range, and target launch date..."
                      className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 sm:min-h-[112px] rounded-lg bg-[#141418] border border-white/15 text-white placeholder-[#8E8E98] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-bright focus-visible:border-red-bright transition-colors resize-y"
                    />
                  </div>

                  <div ref={submitBtnRef} className="pt-1 space-y-2.5">
                    <button
                      type="submit"
                      className="interactive-pill w-full py-3.5 rounded-xl bg-red-primary hover:bg-red-bright text-white font-mono text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(217,15,30,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0F] cursor-pointer"
                    >
                      <span>Send Inquiry</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <p className="text-center text-[11px] sm:text-xs font-mono text-[#B4B4BC]">
                      Your email app will open with the inquiry ready to send.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
