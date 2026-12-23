import React, { useEffect, useState } from 'react';

export const Typewriter = ({
  words = ["MERN STACK DEVELOPER", "FULL-STACK ARCHITECT", "UI/UX ENTHUSIAST"],
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseTime = 1800,
}) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const currentWord = words[index % words.length];

    if (!isDeleting && subIndex === currentWord.length) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseTime);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting, words, typingSpeed, deletingSpeed, pauseTime]);

  const currentWord = words[index % words.length] || '';

  return (
    <span className="inline-flex items-center text-white font-display tracking-widest text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold uppercase drop-shadow-md">
      <span>{currentWord.substring(0, subIndex)}</span>
      <span className="inline-block w-[3px] h-[0.85em] ml-1 bg-red-bright animate-pulse-fast shadow-[0_0_8px_#FF1F2D]" />
    </span>
  );
};

