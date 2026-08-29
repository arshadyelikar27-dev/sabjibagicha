import React, { useState } from 'react';
import { Target, Eye, MapPin, Users } from 'lucide-react';
import { siteData } from '../data/siteData';
import ImageModal from '../components/ImageModal';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutUs() {
  useScrollReveal();

  const [modalState, setModalState] = useState({ isOpen: false, imageSrc: '', altText: '' });
  const openLightbox  = (src, alt) => setModalState({ isOpen: true, imageSrc: src, altText: alt });
  const closeLightbox = ()          => setModalState({ isOpen: false, imageSrc: '', altText: '' });

  return (
    <div style={{ backgroundColor: 'var(--bg-off)' }}>

      {/* ── Page Hero ── */}
      <section
        style={{
          background: 'linear-gradient(135deg, #011a10 0%, #047857 100%)',
          padding: '70px 0 80px',
          textAlign: 'center',
          position: 'relative', overflow: 'hidden',
        }}
      >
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
          }}>🌿 Our Story</span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#ffffff', marginBottom: '12px' }}>
            About SabjiBagicha
          </h1>
          <p style={{ color: '#a7f3d0', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
            Transforming rooftops into organic food gardens across Maharashtra since 2020
          </p>
        </div>
      </section>

      {/* ── Intro + Image ── */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '52px', alignItems: 'center',
          }}>
            {/* Image */}
            <div className="reveal-left" style={{ position: 'relative' }}>
              <img
                src={siteData.about.heroImg}
                alt="Organic Terrace Farming"
                loading="lazy"
                decoding="async"
                width="600"
                height="420"
                style={{
                  borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-xl)',
                  width: '100%', height: '420px', objectFit: 'cover',
                }}
              />
              <div style={{
                position: 'absolute', bottom: '-18px', right: '-18px',
                background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                color: '#022c22',
                padding: '14px 22px',
                borderRadius: 'var(--radius-md)',
                fontWeight: 900, fontSize: '1rem',
                boxShadow: '0 8px 24px rgba(234,179,8,0.4)',
                fontFamily: 'var(--font-secondary)',
                animation: 'float 4s ease-in-out infinite',
              }}>
                🌱 100% Organic
              </div>
            </div>

            {/* Text */}
            <div className="reveal-right">
              <span style={{
                display: 'inline-block', fontSize: '0.8rem',
                color: '#059669', fontWeight: 800, textTransform: 'uppercase',
                letterSpacing: '2px', marginBottom: '12px',
              }}>Our Purpose</span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#0a1a10', marginBottom: '18px' }}>
                {siteData.about.introTitle}
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#1e3a2a', marginBottom: '30px', lineHeight: '1.8', fontWeight: 500 }}>
                {siteData.about.introDesc}
              </p>

              {/* Mission & Vision */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{
                  padding: '20px', borderRadius: 'var(--radius-sm)',
                  background: 'linear-gradient(135deg, #f0fdf6, #e8fdf2)',
                  border: '1.5px solid #b6e8cf',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #059669, #047857)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', flexShrink: 0,
                    }}>
                      <Target size={14} />
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#011a10' }}>
                      {siteData.about.missionTitle}
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: '#1e3a2a', lineHeight: '1.6', fontWeight: 500 }}>
                    {siteData.about.missionDesc}
                  </p>
                </div>

                <div style={{
                  padding: '20px', borderRadius: 'var(--radius-sm)',
                  background: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
                  border: '1.5px solid #fde68a',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#022c22', flexShrink: 0,
                    }}>
                      <Eye size={14} />
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#011a10' }}>
                      {siteData.about.visionTitle}
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: '#1e3a2a', lineHeight: '1.6', fontWeight: 500 }}>
                    {siteData.about.visionDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We Do ── */}
      <section className="section" style={{ background: 'var(--bg-off)' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.about.whatWeDoTitle}</h2>
          <p className="section-desc reveal">
            Our core services designed to get you growing fresh produce hassle-free
          </p>
          <div
            className="stagger"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}
          >
            {siteData.about.whatWeDo.map((item) => (
              <div
                key={item.id}
                className="glass-card reveal"
                style={{ padding: '32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#ffffff' }}
              >
                <div style={{
                  width: '90px', height: '90px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '20px',
                  border: '3px solid #6ee7b7',
                  overflow: 'hidden',
                  animation: 'float 4s ease-in-out infinite',
                }}>
                  <img src={item.icon} alt={item.title} style={{ width: '46px', height: '46px', objectFit: 'contain' }} />
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#011a10', marginBottom: '10px', fontWeight: 800 }}>
                  {item.title}
                </h3>
                <p style={{ color: '#1e3a2a', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '22px', flexGrow: 1, fontWeight: 500 }}>
                  {item.description}
                </p>
                <button
                  onClick={() => openLightbox(item.modalImg, item.title)}
                  className="btn btn-secondary"
                  style={{ width: '100%', fontSize: '0.88rem' }}
                >
                  View Image
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Locations ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.about.locationsTitle}</h2>
          <p className="section-desc reveal">
            Providing certified setup and weekly/monthly expert support in major cities across Maharashtra
          </p>
          <div className="locations-grid stagger">
            {siteData.about.locations.map((city, i) => (
              <div key={i} className="location-badge reveal">
                <MapPin size={13} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle', color: '#059669' }} />
                {city}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section" style={{ background: 'var(--bg-off)' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.about.teamTitle}</h2>
          <p className="section-desc reveal">Our dedicated organic gardeners and branding professionals</p>
          <div
            className="stagger"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '28px' }}
          >
            {siteData.about.team.map((member, i) => (
              <div
                key={i}
                className="glass-card reveal"
                style={{ padding: '28px', textAlign: 'center', background: '#ffffff' }}
              >
                <div style={{
                  position: 'relative', width: '110px', height: '110px',
                  margin: '0 auto 20px', borderRadius: '50%',
                }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    width="110"
                    height="110"
                    style={{
                      width: '100%', height: '100%', borderRadius: '50%',
                      objectFit: 'cover',
                      border: '4px solid #6ee7b7',
                      boxShadow: '0 0 20px rgba(16,185,129,0.3)',
                    }}
                  />
                  <div style={{
                    position: 'absolute', bottom: '0', right: '0',
                    width: '22px', height: '22px', borderRadius: '50%',
                    background: '#10b981',
                    border: '2px solid #fff',
                  }} />
                </div>
                <h3 style={{ fontSize: '1.15rem', color: '#011a10', marginBottom: '6px', fontWeight: 800 }}>
                  {member.name}
                </h3>
                <p style={{ color: '#059669', fontWeight: 700, fontSize: '0.88rem', fontFamily: 'var(--font-secondary)' }}>
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Achievements Gallery ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.about.achievementsTitle}</h2>
          <p className="section-desc reveal">
            Proof of our excellence and media coverage — click any certificate to view full size
          </p>
          <div
            className="stagger"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '22px' }}
          >
            {siteData.about.achievements.map((ach, i) => (
              <div
                key={i}
                onClick={() => openLightbox(ach.img, `Achievement ${i + 1}`)}
                className="reveal"
                style={{
                  cursor: 'zoom-in',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                  transition: 'all 0.3s ease',
                  border: '2px solid #c8f0db',
                  position: 'relative',
                }}
              >
                <img
                  src={ach.img} alt={ach.alt}
                  loading="lazy"
                  decoding="async"
                  width="230"
                  height="230"
                  style={{ width: '100%', height: '230px', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(2,44,34,0.7) 0%, transparent 60%)',
                  display: 'flex', alignItems: 'flex-end', padding: '14px',
                  opacity: 0, transition: 'opacity 0.3s ease',
                }} className="ach-overlay">
                  <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>View Full Size 🔍</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImageModal
        isOpen={modalState.isOpen}
        imageSrc={modalState.imageSrc}
        altText={modalState.altText}
        onClose={closeLightbox}
      />

      <style>{`
        .ach-overlay { display: flex !important; }
        div:hover .ach-overlay { opacity: 1 !important; }
        div:hover img { transform: scale(1.04); }
        @media (max-width: 600px) {
          [style*="gridTemplateColumns: '1fr 1fr'"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
