import { useEffect, useRef } from 'react';

/**
 * useCursorTarget
 * Adds a cursor data attribute (e.g. 'view', 'drag') to an element on mount
 */
export const useCursorTarget = (cursorType = 'view') => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.setAttribute('data-cursor', cursorType);
    }
  }, [cursorType]);

  return ref;
};
