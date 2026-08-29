import React, { useState } from 'react';
import { CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { siteData } from '../data/siteData';
import ImageModal from '../components/ImageModal';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Services({ setCurrentPage }) {
  useScrollReveal();

  const [modalState, setModalState] = useState({ isOpen: false, imageSrc: '', altText: '' });
  const handleOpenInfo = (src, title) => setModalState({ isOpen: true, imageSrc: src, altText: title });
  const handleClose    = ()           => setModalState({ isOpen: false, imageSrc: '', altText: '' });

  const FEATURES = [
    'Certified Organic inputs',
    'Expert setup guide',
    'Pesticide-free warranty',
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-off)' }}>

      {/* ── Page Hero ── */}
      <section style={{
        background: 'linear-gradient(135deg, #011a10 0%, #047857 100%)',
        padding: '70px 0 80px',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div className="orb orb-1" style={{ opacity: 0.1 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span style={{
            display: 'inline-block',
            background: 'rgba(52,211,153,0.15)',
            border: '1px solid rgba(52,211,153,0.3)',
            color: '#6ee7b7', padding: '6px 18px',
            borderRadius: '999px', fontSize: '0.78rem',
            fontWeight: 700, letterSpacing: '2px',
            textTransform: 'uppercase', marginBottom: '16px',
          }}>🛠 What We Offer</span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#ffffff', marginBottom: '12px' }}>
            Our Services
          </h1>
          <p style={{ color: '#a7f3d0', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
            Complete solutions from planting, maintenance to harvesting — we handle it all
          </p>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.services.title}</h2>
          <p className="section-desc reveal">
            Click "More Info" on any service to view photographs of real project works
          </p>
          <div
            className="stagger grid-mobile-stack"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '28px', marginBottom: '50px',
            }}
          >
            {siteData.services.list.map((service, index) => (
              <div
                key={index}
                className="glass-card reveal"
                style={{
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'linear-gradient(135deg, #f8fffe, #f0fdf6)',
                  borderTop: '4px solid #10b981',
                }}
              >
                {/* Number Badge */}
                <div style={{
                  width: '44px', height: '44px',
                  background: 'linear-gradient(135deg, #059669, #047857)',
                  color: '#ffffff',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 900, fontSize: '1.05rem',
                  marginBottom: '20px',
                  fontFamily: 'var(--font-secondary)',
                  boxShadow: '0 4px 12px rgba(5,150,105,0.4)',
                  flexShrink: 0,
                }}>
                  {index + 1}
                </div>

                <h3 style={{ fontSize: '1.2rem', color: '#011a10', marginBottom: '10px', fontWeight: 800, lineHeight: '1.4' }}>
                  {service.title}
                </h3>
                <p style={{ color: '#1e3a2a', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '26px', flexGrow: 1, fontWeight: 500 }}>
                  {service.description}
                </p>

                <button
                  onClick={() => handleOpenInfo(service.img, service.title)}
                  className="btn btn-primary"
                  style={{ width: '100%', fontSize: '0.9rem' }}
                >
                  More Info 📸
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #f0fdf6, #ecfdf5)' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.services.pricing.title}</h2>
          <p className="section-desc reveal">
            Transparent and reasonable pricing packages for customized installation and upkeep
          </p>

          <div className="grid-mobile-stack" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            maxWidth: '820px',
            margin: '0 auto',
          }}>
            {siteData.services.pricing.packages.map((pkg, index) => (
              <div
                key={index}
                className="reveal"
                style={{
                  padding: '38px 30px',
                  textAlign: 'center',
                  background: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: index === 1 ? 'var(--shadow-xl), 0 0 0 3px #eab308' : 'var(--shadow-md)',
                  border: index === 1 ? '2px solid #eab308' : '2px solid #c8f0db',
                  transform: index === 1 ? 'scale(1.04)' : 'scale(1)',
                  position: 'relative',
                }}
              >
                {index === 1 && (
                  <div style={{
                    position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                    color: '#022c22',
                    padding: '5px 16px',
                    borderRadius: '999px',
                    fontSize: '0.72rem', fontWeight: 800,
                    textTransform: 'uppercase', letterSpacing: '1px',
                    boxShadow: '0 4px 12px rgba(234,179,8,0.4)',
                  }}>
                    ⭐ Recommended
                  </div>
                )}

                <h3 style={{ fontSize: '1.3rem', color: '#011a10', marginBottom: '10px', fontWeight: 800 }}>
                  {pkg.name}
                </h3>
                <div style={{
                  fontSize: '2.6rem', fontWeight: 900,
                  background: 'linear-gradient(135deg, #059669, #047857)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  margin: '16px 0',
                  fontFamily: 'var(--font-secondary)',
                }}>
                  {pkg.price}
                </div>
                <p style={{ color: '#1e3a2a', fontSize: '0.95rem', marginBottom: '26px', fontWeight: 500 }}>
                  {pkg.desc}
                </p>

                <ul style={{ textAlign: 'left', marginBottom: '28px', listStyle: 'none' }}>
                  {FEATURES.map((feat, fi) => (
                    <li key={fi} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', fontSize: '0.9rem' }}>
                      <CheckCircle2 size={16} style={{ color: '#059669', flexShrink: 0 }} />
                      <span style={{ color: '#0a1a10', fontWeight: 600 }}>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={`btn ${index === 1 ? 'btn-call' : 'btn-primary'}`}
                  style={{ width: '100%' }}
                >
                  Book Setup
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="section hero-bg-animated"
        style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="reveal" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', color: '#ffffff', marginBottom: '14px' }}>
            Ready to Start Your Terrace Farm?
          </h2>
          <p className="reveal" style={{ color: '#a7f3d0', maxWidth: '520px', margin: '0 auto 34px', fontWeight: 500, fontSize: '1.05rem' }}>
            Get a free consultation and estimate for your terrace space today.
          </p>
          <div className="reveal btn-wrap-mobile" style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a href={siteData.contactDetails.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp" style={{ padding: '14px 34px' }}>
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a href={`tel:${siteData.contactDetails.phone}`} className="btn btn-call" style={{ padding: '14px 34px' }}>
              <Phone size={18} /> Call Now
            </a>
          </div>
        </div>
      </section>

      <ImageModal isOpen={modalState.isOpen} imageSrc={modalState.imageSrc} altText={modalState.altText} onClose={handleClose} />
    </div>
  );
}
