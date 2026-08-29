import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function StickyActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '32px',
        right: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        zIndex: 9990,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(80px)',
        transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {/* WhatsApp */}
      <div className="tooltip-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <span className="tooltip" style={{
          position: 'absolute', right: '70px', top: '50%',
          transform: 'translateY(-50%)',
          background: '#022c22', color: '#fff',
          padding: '6px 14px', borderRadius: '999px',
          fontSize: '0.78rem', fontWeight: 700, whiteSpace: 'nowrap',
          opacity: 0, pointerEvents: 'none', transition: 'opacity 0.2s ease',
        }} id="wa-tooltip">Chat on WhatsApp</span>
        <a
          href={siteData.contactDetails.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          style={{
            width: '58px', height: '58px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #25d366, #20ba5a)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 18px rgba(37,211,102,0.5)',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            animation: 'pulse 2.2s infinite',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.15)';
            e.currentTarget.previousSibling.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.previousSibling.style.opacity = '0';
          }}
        >
          <img
            src="/images/whatsapp.svg"
            alt="WhatsApp"
            style={{ width: '30px', height: '30px', filter: 'brightness(0) invert(1)' }}
          />
        </a>
      </div>

      {/* Phone */}
      <div className="tooltip-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <span style={{
          position: 'absolute', right: '70px', top: '50%',
          transform: 'translateY(-50%)',
          background: '#022c22', color: '#fff',
          padding: '6px 14px', borderRadius: '999px',
          fontSize: '0.78rem', fontWeight: 700, whiteSpace: 'nowrap',
          opacity: 0, pointerEvents: 'none', transition: 'opacity 0.2s ease',
        }} id="call-tooltip">Call 9764016111</span>
        <a
          href={`tel:${siteData.contactDetails.phone}`}
          aria-label="Call SabjiBagicha"
          style={{
            width: '58px', height: '58px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #eab308, #ca8a04)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 18px rgba(234,179,8,0.5)',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            animation: 'pulseCall 2.2s infinite 1.1s',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.15)';
            e.currentTarget.previousSibling.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.previousSibling.style.opacity = '0';
          }}
        >
          <Phone size={24} style={{ color: '#022c22' }} />
        </a>
      </div>
    </div>
  );
}
