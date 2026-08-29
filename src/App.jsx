import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyActions from './components/StickyActions';
import LoadingBar from './components/LoadingBar';
import PageLoader from './components/PageLoader';
import { useLenis } from './hooks/useLenis';
import { preloadAllPages } from './utils/preload';

// Code-split pages for ultra-fast initial bundle loading
const Home     = lazy(() => import('./pages/Home'));
const AboutUs  = lazy(() => import('./pages/AboutUs'));
const Services = lazy(() => import('./pages/Services'));
const WhyUs    = lazy(() => import('./pages/WhyUs'));
const Reviews  = lazy(() => import('./pages/Reviews'));
const Contact  = lazy(() => import('./pages/Contact'));

export default function App() {
  const [currentPage, setCurrentPage]     = useState('home');
  const [transitioning, setTransitioning] = useState(false);
  const [displayPage, setDisplayPage]     = useState('home');
  const { scrollTo } = useLenis();

  // Preload remaining page chunks in background during idle time
  useEffect(() => {
    preloadAllPages();
  }, []);

  // Smooth page transition with instant top scroll & loading bar feedback
  const handleSetPage = (page) => {
    if (page === displayPage) {
      scrollTo('top', { duration: 1.0 });
      return;
    }
    
    setTransitioning(true);
    
    // Scroll to top immediately on route change
    scrollTo('top', { immediate: true });

    setTimeout(() => {
      setDisplayPage(page);
      setCurrentPage(page);
      setTransitioning(false);
    }, 180);
  };

  const renderPage = () => {
    switch (displayPage) {
      case 'home':      return <Home setCurrentPage={handleSetPage} />;
      case 'about-us':  return <AboutUs setCurrentPage={handleSetPage} />;
      case 'services':  return <Services setCurrentPage={handleSetPage} />;
      case 'why-us':    return <WhyUs setCurrentPage={handleSetPage} />;
      case 'reviews':   return <Reviews setCurrentPage={handleSetPage} />;
      case 'contact':   return <Contact setCurrentPage={handleSetPage} />;
      default:          return <Home setCurrentPage={handleSetPage} />;
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: 'var(--bg-off)',
      }}
    >
      {/* Top Loading Progress Bar */}
      <LoadingBar isLoading={transitioning} />

      {/* Brand Navigation Header */}
      <Navbar currentPage={currentPage} setCurrentPage={handleSetPage} />

      {/* Main Content Area with smooth transition & Suspense code splitting */}
      <main
        style={{
          flex: 1,
          opacity: transitioning ? 0 : 1,
          transform: transitioning ? 'translateY(8px)' : 'translateY(0)',
          transition: 'opacity 0.18s ease, transform 0.18s ease',
        }}
      >
        <Suspense fallback={<PageLoader />}>
          {renderPage()}
        </Suspense>
      </main>

      {/* Floating WhatsApp & Call Buttons */}
      <StickyActions />

      {/* Footer */}
      <Footer setCurrentPage={handleSetPage} />
    </div>
  );
}
