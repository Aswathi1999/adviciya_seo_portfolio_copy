import { useState, useCallback, useEffect, useRef } from 'react';


export default function useTouchHover() {
  const [active, setActive] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  // Close when tapping outside on mobile
  useEffect(() => {
    if (!isTouchDevice || !active) return;

    const handleOutsideTouch = (e) => {
      if (elementRef.current && !elementRef.current.contains(e.target)) {
        setActive(false);
      }
    };

    document.addEventListener('touchstart', handleOutsideTouch);
    return () => document.removeEventListener('touchstart', handleOutsideTouch);
  }, [isTouchDevice, active]);

  const handlers = isTouchDevice
    ? {
        onTouchStart: (e) => {
          if (!active) {
            e.preventDefault();
            setActive(true);
          }
          // If already active, let the default click/navigation happen
        },
        onTouchEnd: () => {},
      }
    : {
        onMouseEnter: () => setActive(true),
        onMouseLeave: () => setActive(false),
      };

  return { active, handlers, elementRef, isTouchDevice };
}
