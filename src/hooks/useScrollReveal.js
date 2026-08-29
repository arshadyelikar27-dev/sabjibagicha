import { useEffect } from 'react';

/**
 * useScrollReveal — attaches IntersectionObserver to elements
 * with class "reveal", "reveal-left", "reveal-right", "reveal-scale".
 * Adds class "visible" when they enter viewport.
 */
export function useScrollReveal() {
  useEffect(() => {
    const selectors = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale'];
    const allEls = document.querySelectorAll(selectors.join(', '));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    allEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
}
