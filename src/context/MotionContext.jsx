import React, { createContext, useContext, useEffect } from 'react';

const MotionContext = createContext({
  motionEnabled: true,
});

export const MotionProvider = ({ children }) => {
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-motion', 'on');
    }
  }, []);

  return (
    <MotionContext.Provider value={{ motionEnabled: true }}>
      {children}
    </MotionContext.Provider>
  );
};

export const useMotionPreference = () => useContext(MotionContext);
