import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-center text-white relative overflow-hidden">
      <div className="absolute w-[400px] h-[400px] bg-red-primary/15 blur-[120px] rounded-full pointer-events-none" />

      <h1 className="font-display text-8xl sm:text-9xl font-black text-red-gradient tracking-tight drop-shadow-2xl">
        404
      </h1>
      <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-widest text-white mt-2 mb-4">
        COORDINATES UNREACHABLE
      </h2>
      <p className="text-sm text-[#9A9A9F] max-w-md font-body leading-relaxed mb-8">
        The destination you attempted to access does not exist in this sector.
      </p>

      <div className="flex items-center gap-4">
        <Link to="/" className="btn-primary text-xs flex items-center gap-2">
          <Home className="w-4 h-4" /> Return to Home
        </Link>
      </div>
    </div>
  );
};

