import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useLenis } from '../hooks/useLenis';
import { preloadPage } from '../utils/preload';

const NAV_ICONS = {
  'home': '🏠',
  'about-us': '🌿',
  'services': '🛠',
  'why-us': '💡',
  'reviews': '⭐',
  'contact': '📞',
};

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { scrollTo, lenis } = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      const st = window.scrollY;
      setScrolled(st > 30);

      // Page scroll progress
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? (st / total) * 100 : 0;
      setProgress(pct);
    };

    if (lenis) {
      lenis.on('scroll', handleScroll);
    } else {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      if (lenis) {
        lenis.off('scroll', handleScroll);
      } else {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [lenis]);

  const handleNavClick = (path) => {
    setIsOpen(false);
    if (path === currentPage) {
      scrollTo('top', { duration: 1.0 });
    } else {
      setCurrentPage(path);
      scrollTo('top', { immediate: true });
    }
  };

  return (
    <>
      {/* ── Page Scroll Progress Bar ── */}
      <div
        id="page-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      {/* ── Main Header ── */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
          background: scrolled
            ? 'rgba(255,255,255,0.85)'
            : 'rgba(240,253,246,0.80)',
          WebkitBackdropFilter: 'blur(20px) saturate(160%)',
          backdropFilter: 'blur(20px) saturate(160%)',
          borderBottom: scrolled
            ? '1px solid rgba(167,243,208,0.5)'
            : '1px solid transparent',
          boxShadow: scrolled
            ? '0 4px 24px rgba(4,78,59,0.08)'
            : 'none',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: scrolled ? '68px' : '80px',
            transition: 'height 0.4s ease',
          }}
        >
          {/* ── Logo ── */}
          <button
            onClick={() => handleNavClick('home')}
            onMouseEnter={() => preloadPage('home')}
            onFocus={() => preloadPage('home')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            aria-label="Go to SabjiBagicha Home"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  position: 'relative',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid rgba(52,211,153,0.5)',
                  boxShadow: '0 0 16px rgba(16,185,129,0.35)',
                  flexShrink: 0,
                  animation: 'glow 3s ease-in-out infinite',
                }}
              >
                <img
                  src="/images/logo1.png"
                  alt="SabjiBagicha Logo"
                  width="46"
                  height="46"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                />
              </div>
              <span
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 900,
                  fontFamily: 'var(--font-secondary)',
                  background:
                    'linear-gradient(135deg,#047857 0%,#10b981 40%,#ca8a04 80%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '-0.5px',
                }}
              >
                Sabji Bagicha
              </span>
            </div>
          </button>

          {/* ── Desktop Pill Nav ── */}
          <nav style={{ display: 'none' }} className="desktop-nav">
            <ul
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                listStyle: 'none',
                background: 'rgba(236,253,245,0.7)',
                WebkitBackdropFilter: 'blur(12px)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(167,243,208,0.5)',
                borderRadius: 'var(--radius-full)',
                padding: '5px 8px',
                boxShadow: '0 2px 12px rgba(4,78,59,0.06)',
              }}
            >
              {siteData.header.menuItems.map((item) => {
                const isActive = currentPage === item.path;
                return (
                  <li key={item.path}>
                    <button
                      onClick={() => handleNavClick(item.path)}
                      onMouseEnter={() => preloadPage(item.path)}
                      onFocus={() => preloadPage(item.path)}
                      className={isActive ? 'nav-pill nav-pill-active' : 'nav-pill'}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        background: isActive
                          ? 'linear-gradient(135deg, #059669, #047857)'
                          : 'transparent',
                        color: isActive ? '#ffffff' : 'var(--text-heading)',
                        padding: '8px 16px',
                        borderRadius: 'var(--radius-full)',
                        fontWeight: isActive ? 700 : 600,
                        fontSize: '0.88rem',
                        fontFamily: 'var(--font-secondary)',
                        cursor: 'pointer',
                        transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
                        boxShadow: isActive
                          ? '0 4px 12px rgba(5,150,105,0.4)'
                          : 'none',
                        whiteSpace: 'nowrap',
                        border: 'none',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {/* Active dot indicator */}
                      {isActive && (
                        <span
                          style={{
                            display: 'inline-block',
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(255,255,255,0.85)',
                            boxShadow: '0 0 6px rgba(255,255,255,0.8)',
                            flexShrink: 0,
                          }}
                        />
                      )}
                      {item.name}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <a
              href={`tel:${siteData.contactDetails.phone}`}
              className="btn btn-call"
              style={{ padding: '9px 20px', fontSize: '0.88rem', marginLeft: '12px' }}
            >
              <Phone size={15} />
              Call Now
            </a>
          </nav>

          {/* ── Hamburger ── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="hamburger-btn"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'rgba(16,185,129,0.1)',
              border: '1px solid rgba(16,185,129,0.2)',
              color: 'var(--emerald-800)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div
              style={{
                transition: 'transform 0.3s ease',
                transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
              }}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </div>
          </button>
        </div>

        {/* ── Mobile Menu Drawer ── */}
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '16px',
            right: '16px',
            background: 'rgba(255,255,255,0.95)',
            WebkitBackdropFilter: 'blur(24px)',
            backdropFilter: 'blur(24px)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(167,243,208,0.5)',
            boxShadow: '0 20px 60px rgba(4,78,59,0.15)',
            overflow: 'hidden',
            maxHeight: isOpen ? '600px' : '0',
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? 'translateY(8px) scale(1)' : 'translateY(-10px) scale(0.97)',
            transition:
              'max-height 0.4s ease, opacity 0.3s ease, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            zIndex: 999,
          }}
        >
          <ul style={{ listStyle: 'none', padding: '16px' }}>
            {siteData.header.menuItems.map((item, idx) => {
              const isActive = currentPage === item.path;
              return (
                <li
                  key={item.path}
                  style={{
                    marginBottom: '6px',
                    animation: isOpen
                      ? `fadeUp 0.4s ease ${idx * 0.05}s both`
                      : 'none',
                  }}
                >
                  <button
                    onClick={() => handleNavClick(item.path)}
                    onMouseEnter={() => preloadPage(item.path)}
                    onFocus={() => preloadPage(item.path)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      width: '100%',
                      padding: '13px 18px',
                      borderRadius: 'var(--radius-sm)',
                      background: isActive
                        ? 'linear-gradient(135deg, #059669, #047857)'
                        : 'transparent',
                      color: isActive ? '#ffffff' : 'var(--text-heading)',
                      fontWeight: 700,
                      fontFamily: 'var(--font-secondary)',
                      fontSize: '1rem',
                      cursor: 'pointer',
                      border: isActive
                        ? 'none'
                        : '1px solid transparent',
                      transition: 'all 0.2s ease',
                    }}
                    className={isActive ? '' : 'mobile-nav-hover'}
                  >
                    <span style={{ fontSize: '1.2rem' }}>
                      {NAV_ICONS[item.path] || '•'}
                    </span>
                    {item.name}
                    {isActive && (
                      <span
                        style={{
                          marginLeft: 'auto',
                          fontSize: '0.7rem',
                          backgroundColor: 'rgba(255,255,255,0.25)',
                          padding: '2px 10px',
                          borderRadius: 'var(--radius-full)',
                          fontWeight: 800,
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                        }}
                      >
                        ACTIVE
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            style={{
              display: 'flex',
              gap: '12px',
              padding: '0 16px 20px 16px',
            }}
          >
            <a
              href={`tel:${siteData.contactDetails.phone}`}
              className="btn btn-call"
              style={{ flex: 1 }}
            >
              <Phone size={16} />
              Call Us
            </a>
            <a
              href={siteData.contactDetails.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
              style={{ flex: 1 }}
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <style>{`
        @media (min-width: 992px) {
          .desktop-nav { display: flex !important; align-items: center; }
          .hamburger-btn { display: none !important; }
        }
        .mobile-nav-hover:hover {
          background: rgba(16,185,129,0.08) !important;
          border-color: rgba(16,185,129,0.2) !important;
          color: var(--emerald-700) !important;
        }
        @keyframes fadeUp {
          from { opacity:0; transform: translateY(12px); }
          to   { opacity:1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
