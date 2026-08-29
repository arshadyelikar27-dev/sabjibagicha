import React from 'react';
import { ArrowRight, Star, ShieldCheck, MessageCircle, Phone, TrendingUp, Leaf, Users } from 'lucide-react';
import { siteData } from '../data/siteData';
import SavingsCalculator from '../components/SavingsCalculator';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLenis } from '../hooks/useLenis';

const STATS = [
  { icon: <TrendingUp size={20} />, value: '85+',  label: 'Farms Installed' },
  { icon: <Users size={20} />,      value: '120+', label: 'Happy Families'  },
  { icon: <Star size={20} />,       value: '4.8⭐', label: 'Average Rating'  },
  { icon: <Leaf size={20} />,       value: '100%', label: 'Organic Inputs'  },
];

export default function Home({ setCurrentPage }) {
  useScrollReveal();
  const { scrollTo } = useLenis();

  const handleNavigate = (page) => {
    setCurrentPage(page);
    scrollTo('top', { immediate: true });
  };

  return (
    <div>
      {/* ═══════════════════════════════════════════════════
          HERO BANNER — animated gradient + floating orbs
          ═══════════════════════════════════════════════════ */}
      <section
        className="hero-bg-animated"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '94vh', display: 'flex', alignItems: 'center' }}
      >
        {/* Floating background orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        {/* Banner image with layered overlays */}
        <img
          src={siteData.home.bannerImg}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', zIndex: 0,
            opacity: 0.22,
          }}
        />
        {/* Radial glow overlay */}
        <div
          style={{
            position: 'absolute', inset: 0, zIndex: 1,
            background: 'radial-gradient(ellipse at 65% 40%, rgba(16,185,129,0.18) 0%, transparent 60%), radial-gradient(ellipse at 15% 80%, rgba(234,179,8,0.12) 0%, transparent 50%)',
          }}
        />

        {/* Hero Content */}
        <div
          className="container hero-content"
          style={{ position: 'relative', zIndex: 2, padding: '100px 24px 80px' }}
        >
          <div style={{ maxWidth: '760px' }}>
            {/* Badge */}
            <div
              className="reveal"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'rgba(16,185,129,0.15)',
                border: '1px solid rgba(52,211,153,0.4)',
                color: '#6ee7b7',
                padding: '7px 18px', borderRadius: '999px',
                fontSize: '0.82rem', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '1.5px',
                marginBottom: '22px',
                WebkitBackdropFilter: 'blur(8px)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <ShieldCheck size={14} />
              100% Organic Terrace Farming • Maharashtra
            </div>

            {/* Headline */}
            <h1
              className="reveal hero-title"
              style={{
                fontSize: 'clamp(2.4rem, 6vw, 4rem)',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.1,
                marginBottom: '22px',
                textShadow: '0 4px 16px rgba(0,0,0,0.3)',
                fontFamily: 'var(--font-secondary)',
                letterSpacing: '-1px',
              }}
            >
              Fresh Organic Veggies<br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #eab308, #fde047)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Grown on Your Terrace!
              </span>
            </h1>

            {/* Description */}
            <p
              className="reveal"
              style={{
                fontSize: 'clamp(1rem, 2.2vw, 1.2rem)',
                color: '#a7f3d0',
                marginBottom: '38px',
                lineHeight: 1.7,
                maxWidth: '580px',
                fontWeight: 500,
              }}
            >
              {siteData.home.about.description}
            </p>

            {/* CTA Buttons */}
            <div
              className="reveal btn-wrap-mobile"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '50px' }}
            >
              <a
                href={siteData.contactDetails.whatsappUrl}
                target="_blank" rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ padding: '14px 34px', fontSize: '1rem' }}
              >
                <MessageCircle size={20} /> 📲 WhatsApp
              </a>
              <a
                href={`tel:${siteData.contactDetails.phone}`}
                className="btn btn-call"
                style={{ padding: '14px 34px', fontSize: '1rem' }}
              >
                <Phone size={20} /> 📞 Call Us
              </a>
              <button
                onClick={() => handleNavigate('contact')}
                className="btn"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  color: '#ffffff',
                  border: '1.5px solid rgba(255,255,255,0.3)',
                  padding: '14px 34px', fontSize: '1rem',
                  WebkitBackdropFilter: 'blur(8px)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                Book Free Consultation <ArrowRight size={17} />
              </button>
            </div>

            {/* Stats Row */}
            <div
              className="reveal stagger hero-stats"
              style={{
                display: 'flex', flexWrap: 'wrap', gap: '0',
                borderTop: '1px solid rgba(255,255,255,0.12)',
                paddingTop: '28px',
              }}
            >
              {STATS.map((s, i) => (
                <div
                  key={i}
                  className="reveal hero-stat-item"
                  style={{
                    padding: '0 28px 0 0',
                    borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.12)' : 'none',
                    marginRight: '28px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#a7f3d0', marginBottom: '4px' }}>
                    {s.icon}
                  </div>
                  <div style={{ fontSize: '1.9rem', fontWeight: 900, color: '#eab308', fontFamily: 'var(--font-secondary)', lineHeight: 1 }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#6ee7b7', fontWeight: 600, marginTop: '2px' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: 'absolute', bottom: '28px', left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
            color: 'rgba(167,243,208,0.6)', fontSize: '0.72rem',
            fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', zIndex: 3,
            animation: 'float 2.5s ease-in-out infinite',
          }}
        >
          Scroll to Explore
          <div style={{ width: '1.5px', height: '40px', background: 'linear-gradient(to bottom, rgba(167,243,208,0.6), transparent)' }} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          ABOUT SECTION
          ═══════════════════════════════════════════════════ */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div
            className="grid-mobile-stack"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '60px', alignItems: 'center',
            }}
          >
            {/* Image with decorative frame */}
            <div className="reveal-left" style={{ position: 'relative' }}>
              <img
                src="/images/hero3.jpg"
                alt="Organic Terrace Farm Setup"
                loading="lazy"
                decoding="async"
                width="600"
                height="420"
                style={{
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-xl)',
                  width: '100%', height: '420px', objectFit: 'cover',
                }}
              />
              {/* Floating badge */}
              <div
                style={{
                  position: 'absolute', bottom: '-16px', right: '-16px',
                  background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                  color: '#022c22',
                  padding: '14px 22px',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 900, fontSize: '0.95rem',
                  boxShadow: '0 8px 24px rgba(234,179,8,0.4)',
                  fontFamily: 'var(--font-secondary)',
                  animation: 'float 4s ease-in-out infinite',
                }}
              >
                🌱 100% Organic
              </div>
            </div>

            {/* Text content */}
            <div className="reveal-right">
              <span style={{
                display: 'inline-block',
                fontSize: '0.82rem', color: '#059669', fontWeight: 800,
                textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px',
              }}>
                🌿 Healthy Living
              </span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)', color: '#011a10', marginBottom: '18px' }}>
                {siteData.home.about.title}
              </h2>
              <p style={{
                fontSize: '1.05rem', color: '#1e3a2a',
                marginBottom: '28px', lineHeight: '1.8', fontWeight: 500,
              }}>
                {siteData.home.about.description} We believe that pesticide-free vegetables grown locally contribute directly to the health, well-being, and financial savings of every family across Maharashtra.
              </p>
              <div className="btn-wrap-mobile" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <button onClick={() => handleNavigate('about-us')} className="btn btn-primary">
                  Learn More <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => handleNavigate('services')}
                  className="btn btn-secondary"
                >
                  Our Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SERVICES SECTION — light green bg
          ═══════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--bg-off)' }}>
        <div className="container">
          <h2 className="section-title reveal">Our Services</h2>
          <p className="section-desc reveal">
            We handle everything from initial setup to weekly maintenance for maximum organic yield
          </p>

          <div
            className="stagger"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '28px', marginBottom: '44px',
            }}
          >
            {siteData.home.services.map((service, i) => (
              <div
                key={service.id}
                className="glass-card reveal"
                style={{ padding: '32px', borderTop: '4px solid #10b981' }}
              >
                <div style={{
                  fontSize: '2.8rem', marginBottom: '16px',
                  animation: 'float 4s ease-in-out infinite',
                  animationDelay: `${i * 0.5}s`,
                }}>
                  {service.title.split(' ')[0]}
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#011a10', marginBottom: '10px', fontWeight: 800 }}>
                  {service.title.replace(service.title.split(' ')[0], '').trim()}
                </h3>
                <p style={{ color: '#1e3a2a', fontSize: '0.95rem', lineHeight: '1.7', fontWeight: 500 }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={() => handleNavigate('services')} className="btn btn-primary">
              View All Services <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          WHY US HIGHLIGHTS
          ═══════════════════════════════════════════════════ */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <h2 className="section-title reveal">Why Choose Us?</h2>
          <p className="section-desc reveal">
            The most trusted organic terrace installation and maintenance experts in Maharashtra
          </p>

          <div
            className="stagger"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '28px', marginBottom: '44px',
            }}
          >
            {siteData.home.whyChooseUs.map((item) => (
              <div
                key={item.id}
                className="glass-card reveal"
                style={{
                  padding: '32px',
                  borderLeft: '4px solid #10b981',
                  background: 'rgba(240,253,246,0.9)',
                }}
              >
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '16px',
                  fontSize: '1.3rem',
                }}>
                  ✔
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#011a10', marginBottom: '10px', fontWeight: 800 }}>
                  {item.title.replace('✔', '').trim()}
                </h3>
                <p style={{ color: '#1e3a2a', fontSize: '0.95rem', lineHeight: '1.7', fontWeight: 500 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={() => handleNavigate('why-us')} className="btn btn-secondary">
              Know More
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          ROI CALCULATOR SECTION — dark emerald bg
          ═══════════════════════════════════════════════════ */}
      <section
        className="section"
        style={{
          background: 'linear-gradient(135deg, #022c22 0%, #047857 100%)',
          position: 'relative', overflow: 'hidden',
        }}
      >
        <div className="orb orb-1" style={{ opacity: 0.08, top: '-60px', right: '-60px' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="section-title reveal" style={{ color: '#ffffff' }}>
            💰 Interactive ROI Calculator
          </h2>
          <p className="section-desc reveal" style={{ color: '#a7f3d0' }}>
            See how much money you can save growing fresh organic vegetables on your terrace
          </p>
          <div className="reveal">
            <SavingsCalculator />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          REVIEWS SECTION — off-white bg
          ═══════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--bg-off)' }}>
        <div className="container">
          <h2 className="section-title reveal">What Our Customers Say</h2>
          <p className="section-desc reveal">
            Real stories from families who transformed their terraces into organic food gardens
          </p>

          <div
            className="stagger"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '28px', marginBottom: '44px',
            }}
          >
            {siteData.home.reviews.map((rev, index) => (
              <div
                key={index}
                className="glass-card reveal"
                style={{ padding: '36px', position: 'relative', background: '#ffffff' }}
              >
                <div style={{
                  position: 'absolute', top: '16px', right: '22px',
                  fontSize: '5rem', color: '#d1fae5', lineHeight: 1,
                  fontFamily: 'Georgia, serif', pointerEvents: 'none',
                }}>
                  "
                </div>
                <div style={{ display: 'flex', gap: '3px', marginBottom: '16px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={17} fill="#eab308" style={{ color: '#eab308' }} />
                  ))}
                </div>
                <p style={{
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  color: '#0a1a10',
                  marginBottom: '20px',
                  lineHeight: '1.7',
                  fontWeight: 600,
                  position: 'relative', zIndex: 1,
                }}>
                  {rev.text}
                </p>
                <div style={{
                  fontWeight: 800, color: '#047857',
                  fontSize: '0.95rem', fontFamily: 'var(--font-secondary)',
                }}>
                  {rev.author}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={() => handleNavigate('reviews')} className="btn btn-primary">
              Read More Reviews
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CTA — animated gradient
          ═══════════════════════════════════════════════════ */}
      <section
        className="section hero-bg-animated"
        style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}
      >
        <div className="orb orb-2" style={{ opacity: 0.07 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="reveal">
            <span style={{
              display: 'inline-block',
              background: 'rgba(52,211,153,0.15)',
              border: '1px solid rgba(52,211,153,0.3)',
              color: '#6ee7b7',
              padding: '6px 18px', borderRadius: '999px',
              fontSize: '0.8rem', fontWeight: 700,
              letterSpacing: '1.5px', textTransform: 'uppercase',
              marginBottom: '18px',
            }}>
              🌿 Start Today
            </span>
          </div>
          <h2
            className="reveal"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#ffffff', marginBottom: '14px', lineHeight: 1.2 }}
          >
            {siteData.home.cta.title}
          </h2>
          <p
            className="reveal"
            style={{ fontSize: '1.1rem', color: '#a7f3d0', maxWidth: '560px', margin: '0 auto 36px', fontWeight: 500 }}
          >
            {siteData.home.cta.description}
          </p>
          <div
            className="reveal btn-wrap-mobile"
            style={{ display: 'flex', justifyContent: 'center', gap: '18px', flexWrap: 'wrap' }}
          >
            <a
              href={siteData.contactDetails.whatsappUrl}
              target="_blank" rel="noreferrer"
              className="btn btn-whatsapp"
              style={{ padding: '15px 38px', fontSize: '1.05rem' }}
            >
              <MessageCircle size={20} /> 📲 WhatsApp
            </a>
            <a
              href={`tel:${siteData.contactDetails.phone}`}
              className="btn btn-call"
              style={{ padding: '15px 38px', fontSize: '1.05rem' }}
            >
              <Phone size={20} /> 📞 Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
