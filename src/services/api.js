import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api/v1';
export const BACKEND_ORIGIN = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace(/\/api\/v1\/?$/, '')
  : '';

export const resolveMediaUrl = (url) => {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
    return trimmed;
  }
  if (trimmed.startsWith('/uploads/') && BACKEND_ORIGIN) {
    return `${BACKEND_ORIGIN}${trimmed}`;
  }
  const base = import.meta.env.BASE_URL || '/';
  if (trimmed.startsWith('/') && base !== '/' && !trimmed.startsWith(base)) {
    return `${base.replace(/\/$/, '')}${trimmed}`;
  }
  return trimmed;
};

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Public endpoints
export const fetchSettings = () => api.get('/settings').then((res) => res.data.data);
export const fetchAbout = () => api.get('/about').then((res) => res.data.data);
export const fetchSkills = () => api.get('/skills').then((res) => res.data.data);
export const fetchProjects = (category) =>
  api.get(`/projects${category && category !== 'All' ? `?category=${category}` : ''}`).then((res) => res.data.data);
export const fetchProjectBySlug = (slug) => api.get(`/projects/${slug}`).then((res) => res.data.data);
export const fetchCertificates = () => api.get('/certificates').then((res) => res.data.data);
export const fetchEducation = (type) =>
  api.get(`/education${type ? `?type=${type}` : ''}`).then((res) => res.data.data);
const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim();
const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim();
const DEFAULT_FORWARD_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL || 'ashwinsanjaym22@gmail.com').trim();

/**
 * Forward contact submissions to the configured email-forwarding service
 * (Formspree, Web3Forms, or FormSubmit) and mirror to the backend if available.
 */
export const submitContactForm = async ({
  name,
  email,
  subject,
  message,
  service,
  timeline,
  recipientEmail,
  honeypot,
}) => {
  if (honeypot) {
    return { success: true };
  }

  // Mirror to local API non-blockingly if backend is running
  const backendMirror = api
    .post('/contact', { name, email, subject, message, honeypot })
    .catch(() => null);

  let forwardPromise;
  if (FORMSPREE_ENDPOINT) {
    forwardPromise = axios
      .post(
        FORMSPREE_ENDPOINT,
        {
          name,
          email,
          _replyto: email,
          _subject: subject,
          service,
          timeline,
          message,
        },
        { headers: { Accept: 'application/json' } }
      )
      .then((res) => res.data);
  } else if (WEB3FORMS_KEY) {
    forwardPromise = axios
      .post(
        'https://api.web3forms.com/submit',
        {
          access_key: WEB3FORMS_KEY,
          from_name: 'Ashwin Portfolio',
          name,
          email,
          subject,
          service,
          timeline,
          message,
        },
        { headers: { Accept: 'application/json' } }
      )
      .then((res) => {
        if (!res.data?.success) {
          throw new Error(res.data?.message || 'Web3Forms rejected the submission.');
        }
        return res.data;
      });
  } else {
    const targetEmail = (recipientEmail || DEFAULT_FORWARD_EMAIL).trim();
    forwardPromise = axios
      .post(
        `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`,
        {
          name,
          email,
          _replyto: email,
          _subject: subject,
          service,
          timeline,
          message,
          _template: 'table',
        },
        { headers: { Accept: 'application/json' } }
      )
      .then((res) => {
        const ok = res.data?.success === true || res.data?.success === 'true';
        if (!ok) {
          throw new Error(
            res.data?.message ||
              `Email forwarding requires one-time activation at ${targetEmail}.`
          );
        }
        return res.data;
      });
  }

  const [forwardRes] = await Promise.all([forwardPromise, backendMirror]);
  return forwardRes;
};

export const trackAnalytics = (eventData) => {
  if (!import.meta.env.VITE_API_URL) return Promise.resolve();
  return api.post('/analytics/track', eventData).catch(() => {});
};

