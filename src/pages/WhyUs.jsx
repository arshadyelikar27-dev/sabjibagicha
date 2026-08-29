import React from 'react';
import { ShieldCheck, Sparkles, Phone, MessageCircle } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function WhyUs({ setCurrentPage }) {
  useScrollReveal();

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
          }}>💡 Our Advantage</span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#ffffff', marginBottom: '12px' }}>
            Why Choose Us
          </h1>
          <p style={{ color: '#a7f3d0', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
            Empowering families with fresh organic food right on their rooftops
          </p>
        </div>
      </section>

      {/* ── Hero Desc ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '860px', textAlign: 'center' }}>
          <h2 className="reveal" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.1rem)', color: '#011a10', marginBottom: '20px' }}>
            {siteData.whyUs.heroTitle}
          </h2>
          <p className="reveal" style={{ fontSize: '1.1rem', color: '#1e3a2a', lineHeight: '1.8', fontWeight: 500 }}>
            {siteData.whyUs.heroDesc}
          </p>
        </div>
      </section>

      {/* ── Core Strengths ── */}
      <section className="section" style={{ background: 'var(--bg-off)' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.whyUs.strengthsTitle}</h2>
          <p className="section-desc reveal">
            What makes us the preferred choice for terrace farming installations across Maharashtra
          </p>
          <div
            className="stagger grid-mobile-stack"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}
          >
            {siteData.whyUs.strengths.map((strength, index) => (
              <div
                key={index}
                className="glass-card reveal"
                style={{
                  padding: '32px',
                  background: '#ffffff',
                  borderTop: '4px solid #10b981',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{
                  fontSize: '2.8rem', marginBottom: '16px',
                  display: 'inline-block',
                  animation: `float 4s ease-in-out ${index * 0.4}s infinite`,
                }}>
                  {strength.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#011a10', marginBottom: '10px', fontWeight: 800 }}>
                  {strength.title}
                </h3>
                <p
                  style={{ color: '#1e3a2a', fontSize: '0.95rem', lineHeight: '1.7', fontWeight: 500 }}
                  dangerouslySetInnerHTML={{ __html: strength.desc }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits & Differences ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="grid-mobile-stack" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '36px',
          }}>
            {/* Benefits */}
            <div
              className="reveal-left"
              style={{
                padding: '38px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, #f0fdf6, #e8fdf2)',
                border: '2px solid #a7f3d0',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h3 style={{
                fontSize: '1.45rem', color: '#011a10', marginBottom: '24px',
                display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 800,
              }}>
                <span style={{
                  width: '38px', height: '38px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Sparkles size={18} style={{ color: '#022c22' }} />
                </span>
                {siteData.whyUs.benefitsTitle}
              </h3>
              <ul style={{ listStyle: 'none' }}>
                {siteData.whyUs.benefits.map((benefit, i) => (
                  <li key={i} style={{
                    display: 'flex', alignItems: 'flex-start', gap: '12px',
                    marginBottom: '14px', fontSize: '1rem',
                  }}>
                    <span style={{
                      color: '#059669', fontWeight: 900, fontSize: '1.1rem', flexShrink: 0,
                      marginTop: '2px',
                    }}>✓</span>
                    <span style={{ color: '#0a1a10', fontWeight: 600, lineHeight: '1.6' }}>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Differences */}
            <div
              className="reveal-right"
              style={{
                padding: '38px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, #f8fffe, #f0fdf6)',
                border: '2px solid #c8f0db',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h3 style={{
                fontSize: '1.45rem', color: '#011a10', marginBottom: '24px',
                display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 800,
              }}>
                <span style={{
                  width: '38px', height: '38px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #059669, #047857)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <ShieldCheck size={18} style={{ color: '#ffffff' }} />
                </span>
                {siteData.whyUs.differenceTitle}
              </h3>
              <ul style={{ listStyle: 'none' }}>
                {siteData.whyUs.differences.map((diff, i) => (
                  <li key={i} style={{
                    display: 'flex', alignItems: 'flex-start', gap: '10px',
                    marginBottom: '14px', fontSize: '1rem', lineHeight: '1.6',
                  }}>
                    <span style={{ flexShrink: 0, fontSize: '1.1rem' }}>👉</span>
                    <span
                      style={{ color: '#0a1a10', fontWeight: 600 }}
                      dangerouslySetInnerHTML={{ __html: diff.replace('👉', '').trim() }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Savings Info — Dark bg ── */}
      <section
        className="section hero-bg-animated"
        style={{ color: '#fff', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
      >
        <div className="orb orb-2" style={{ opacity: 0.08 }} />
        <div className="container" style={{ maxWidth: '820px', position: 'relative', zIndex: 1 }}>
          <h2 className="reveal" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', color: '#eab308', marginBottom: '14px' }}>
            {siteData.whyUs.savingsTitle}
          </h2>
          <p className="reveal" style={{ fontSize: '1.1rem', color: '#a7f3d0', marginBottom: '40px', lineHeight: '1.7', fontWeight: 500 }}>
            {siteData.whyUs.savingsDesc}
          </p>

          <div
            className="stagger grid-mobile-stack"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '18px', marginBottom: '44px',
            }}
          >
            {siteData.whyUs.savingsPoints.map((point, i) => (
              <div
                key={i}
                className="reveal"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  padding: '24px 20px',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <span style={{ fontSize: '1.6rem', color: '#eab308' }}>✔</span>
                <p style={{ marginTop: '10px', fontWeight: 700, fontSize: '0.98rem', color: '#e8fdf2' }}>
                  {point}
                </p>
              </div>
            ))}
          </div>

          <button onClick={() => handleNavigate('contact')} className="btn btn-call reveal" style={{ padding: '14px 36px', fontSize: '1rem' }}>
            Calculate Your Savings
          </button>
        </div>
      </section>

      {/* ── Testimonials Quote ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <h2 className="section-title reveal">What Our Customers Say</h2>
          <div
            className="stagger grid-mobile-stack"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}
          >
            {siteData.whyUs.testimonials.map((test, i) => (
              <div
                key={i}
                className="glass-card reveal"
                style={{
                  padding: '32px',
                  background: '#f8fffe',
                  borderLeft: '5px solid #eab308',
                  position: 'relative',
                }}
              >
                <div style={{
                  position: 'absolute', top: '10px', right: '18px',
                  fontSize: '4.5rem', color: '#d1fae5', lineHeight: 1,
                  fontFamily: 'Georgia, serif', pointerEvents: 'none',
                }}>"</div>
                <p style={{ fontSize: '1.05rem', fontStyle: 'italic', color: '#0a1a10', marginBottom: '16px', lineHeight: '1.7', fontWeight: 600, position: 'relative', zIndex: 1 }}>
                  {test.text}
                </p>
                <span style={{ fontWeight: 800, fontSize: '0.9rem', color: '#059669', fontFamily: 'var(--font-secondary)' }}>
                  — {test.author}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: 'linear-gradient(135deg, #011a10 0%, #022c22 100%)',
        color: '#fff', textAlign: 'center', padding: '80px 0',
      }}>
        <div className="container">
          <h2 className="reveal" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', color: '#ffffff', marginBottom: '14px' }}>
            {siteData.whyUs.ctaTitle}
          </h2>
          <p className="reveal" style={{ fontSize: '1.05rem', color: '#a7f3d0', maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.7', fontWeight: 500 }}>
            Call us at{' '}
            <a href={`tel:${siteData.contactDetails.phone}`} style={{ color: '#eab308', fontWeight: 800 }}>
              {siteData.contactDetails.phone}
            </a>{' '}
            or contact us. Let's turn your terrace into a green, money-saving, organic paradise 🌿
          </p>
          <div className="reveal btn-wrap-mobile" style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a href={`tel:${siteData.contactDetails.phone}`} className="btn btn-call" style={{ padding: '14px 34px' }}>
              <Phone size={18} /> Call {siteData.contactDetails.phone}
            </a>
            <a href={siteData.contactDetails.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp" style={{ padding: '14px 34px' }}>
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
