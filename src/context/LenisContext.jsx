import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const LenisContext = createContext(null);

export function LenisProvider({ children }) {
  const [lenis, setLenis] = useState(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth easeOutExpo
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
      autoResize: true,
    });

    lenisRef.current = instance;
    setLenis(instance);

    // Request Animation Frame loop
    let rafId;
    function raf(time) {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Global click handler for anchor links with hash (#id)
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      
      const href = anchor.getAttribute('href');
      if (href && href !== '#' && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          instance.scrollTo(target, {
            offset: -80, // Offset for sticky navbar
            duration: 1.2,
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Expose lenis to window for testing / external control
    window.lenis = instance;

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
      delete window.lenis;
    };
  }, []);

  const scrollTo = (target, options = {}) => {
    if (!lenisRef.current) {
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options.immediate ? 'auto' : 'smooth' });
      } else if (target === 'top') {
        window.scrollTo({ top: 0, behavior: options.immediate ? 'auto' : 'smooth' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: options.immediate ? 'auto' : 'smooth' });
      }
      return;
    }

    if (target === 'top') {
      lenisRef.current.scrollTo(0, {
        duration: options.immediate ? 0 : (options.duration ?? 1),
        immediate: options.immediate ?? false,
      });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      if (el) {
        lenisRef.current.scrollTo(el, {
          offset: options.offset ?? -80,
          duration: options.duration ?? 1.2,
          immediate: options.immediate ?? false,
          ...options,
        });
      }
    } else {
      lenisRef.current.scrollTo(target, {
        offset: options.offset ?? 0,
        duration: options.duration ?? 1.2,
        immediate: options.immediate ?? false,
        ...options,
      });
    }
  };

  return (
    <LenisContext.Provider value={{ lenis, scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}

export function useLenis() {
  return useContext(LenisContext) || { lenis: null, scrollTo: () => {} };
}
