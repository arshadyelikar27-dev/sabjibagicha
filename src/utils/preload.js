// Page preload registry for instant 0ms hover-to-click navigation
const pageLoaders = {
  'home': () => import('../pages/Home'),
  'about-us': () => import('../pages/AboutUs'),
  'services': () => import('../pages/Services'),
  'why-us': () => import('../pages/WhyUs'),
  'reviews': () => import('../pages/Reviews'),
  'contact': () => import('../pages/Contact'),
};

const preloadedSet = new Set();

export function preloadPage(pageKey) {
  if (pageLoaders[pageKey] && !preloadedSet.has(pageKey)) {
    preloadedSet.add(pageKey);
    // Prefetch the module in the background
    pageLoaders[pageKey]().catch(() => {
      preloadedSet.delete(pageKey);
    });
  }
}

export function preloadAllPages() {
  // Can be called during requestIdleCallback
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => {
      Object.keys(pageLoaders).forEach((key) => preloadPage(key));
    });
  } else {
    setTimeout(() => {
      Object.keys(pageLoaders).forEach((key) => preloadPage(key));
    }, 2000);
  }
}
