import React from 'react';

export const AmbientLightOrb = () => {
  return (
    <>
      <div
        aria-hidden="true"
        className="animate-orb-drift fixed top-1/4 -left-32 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(217,15,30,0.24)_0%,_rgba(122,10,18,0.10)_45%,_transparent_75%)] blur-[110px] pointer-events-none z-[2]"
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift-reverse fixed top-2/3 -right-32 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,31,45,0.2)_0%,_rgba(122,10,18,0.08)_45%,_transparent_75%)] blur-[120px] pointer-events-none z-[2]"
      />
    </>
  );
};
