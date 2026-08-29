import React from 'react';
import { Phone, Mail, MapPin, Award, ShieldCheck, Heart } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useLenis } from '../hooks/useLenis';
import { preloadPage } from '../utils/preload';

export default function Footer({ setCurrentPage }) {
  const { scrollTo } = useLenis();

  const handleFooterLinkClick = (page) => {
    setCurrentPage(page);
    scrollTo('top', { immediate: true });
  };

  return (
    <footer style={{
      backgroundColor: 'var(--emerald-900)',
      color: '#f8fafc',
      padding: '70px 0 30px 0',
      fontFamily: 'var(--font-primary)',
      borderTop: '5px solid var(--accent-gold)'
    }}>
      <div className="container">
        <div className="grid-mobile-stack" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '50px'
        }}>
          {/* Column 1: Brand & Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <img 
                src={siteData.header.logoSrc} 
                alt="SabjiBagicha Logo" 
                width="48"
                height="48"
                loading="lazy"
                decoding="async"
                style={{ height: '48px', width: 'auto', borderRadius: '50%', backgroundColor: '#fff', padding: '2px' }}
              />
              <span style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: '#fff',
                fontFamily: 'var(--font-secondary)'
              }}>
                {siteData.header.logoText}
              </span>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '20px', lineHeight: '1.7' }}>
              We install and maintain organic terrace farming systems across Maharashtra. Grow fresh, healthy, and pesticide-free vegetables at home.
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#a7f3d0' }}>
                <ShieldCheck size={16} />
                <span>100% Organic</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#a7f3d0' }}>
                <Award size={16} />
                <span>Trusted Expert</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ color: '#fff', marginBottom: '20px', fontSize: '1.15rem', position: 'relative', paddingBottom: '8px' }}>
              Quick Links
              <span style={{ position: 'absolute', bottom: 0, left: 0, width: '35px', height: '2px', backgroundColor: 'var(--accent-gold)' }} />
            </h4>
            <ul style={{ listStyle: 'none' }}>
              {siteData.header.menuItems.map((item) => (
                <li key={item.path} style={{ marginBottom: '12px' }}>
                  <button 
                    onClick={() => handleFooterLinkClick(item.path)}
                    onMouseEnter={() => preloadPage(item.path)}
                    onFocus={() => preloadPage(item.path)}
                    style={{
                      color: '#cbd5e1',
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      display: 'block',
                      transition: 'all 0.2s ease',
                      textAlign: 'left'
                    }}
                    className="footer-link-hover-effect"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact info */}
          <div>
            <h4 style={{ color: '#fff', marginBottom: '20px', fontSize: '1.15rem', position: 'relative', paddingBottom: '8px' }}>
              Contact Us
              <span style={{ position: 'absolute', bottom: 0, left: 0, width: '35px', height: '2px', backgroundColor: 'var(--accent-gold)' }} />
            </h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
                <Phone size={18} style={{ color: 'var(--accent-gold)', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Call / WhatsApp</div>
                  <a href={`tel:${siteData.contactDetails.phone}`} style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>
                    {siteData.contactDetails.formattedPhone}
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
                <Mail size={18} style={{ color: 'var(--accent-gold)', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Email Address</div>
                  <a href={`mailto:${siteData.contactDetails.email}`} style={{ color: '#fff', fontSize: '0.95rem' }}>
                    {siteData.contactDetails.email}
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
                <MapPin size={18} style={{ color: 'var(--accent-gold)', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Region Served</div>
                  <span style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>
                    Latur, Pune, Mumbai, Nashik & across Maharashtra
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom divider & copyright */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '25px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          fontSize: '0.9rem',
          color: '#94a3b8',
          textAlign: 'center'
        }}>
          <p>&copy; {new Date().getFullYear()} SabjiBagicha. All Rights Reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}>
            Designed for healthy living with <Heart size={12} style={{ color: '#ef4444', fill: '#ef4444' }} /> in Maharashtra.
          </p>
        </div>
      </div>
      <style>{`
        .footer-link-hover-effect:hover {
          color: var(--accent-gold) !important;
          transform: translateX(4px);
        }
      `}</style>
    </footer>
  );
}
