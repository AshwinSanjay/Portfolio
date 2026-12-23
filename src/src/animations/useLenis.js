export const getLenis = () => null;

export const stopLenis = () => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden';
  }
};

export const startLenis = () => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
};

const getHeaderOffset = () => {
  if (typeof document === 'undefined') return 80;
  const header = document.querySelector('header');
  return header ? Math.ceil(header.getBoundingClientRect().height) + 12 : 80;
};

export const scrollTo = (target, options = {}) => {
  if (typeof window === 'undefined') return;

  const { updateHash = false, instant = false } = options;
  const behavior = instant ? 'auto' : 'smooth';

  if (typeof target === 'number') {
    window.scrollTo({ top: Math.max(0, target), behavior });
    if (updateHash && target === 0 && window.location.hash !== '#home') {
      window.history.pushState(null, '', '#home');
    }
    return;
  }

  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;

  const isHome = typeof target === 'string' && target === '#home';
  const top = isHome
    ? 0
    : Math.max(0, el.getBoundingClientRect().top + window.scrollY - getHeaderOffset());

  window.scrollTo({ top, behavior });

  if (updateHash && typeof target === 'string' && target.startsWith('#')) {
    if (window.location.hash !== target) {
      window.history.pushState(null, '', target);
    }
  }
};

export const useLenis = () => null;
