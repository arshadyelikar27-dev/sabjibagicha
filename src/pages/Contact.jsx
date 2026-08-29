import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, Facebook, Instagram, Youtube } from 'lucide-react';
import { siteData } from '../data/siteData';
import Toast from '../components/Toast';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact() {
  useScrollReveal();

  const [firstName, setFirstName]     = useState('');
  const [lastName, setLastName]       = useState('');
  const [email, setEmail]             = useState('');
  const [message, setMessage]         = useState('');
  const [commentName, setCommentName] = useState('');
  const [mobNumber, setMobNumber]     = useState('');
  const [showToast, setShowToast]     = useState(false);
  const [toastMsg, setToastMsg]       = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email) {
      alert('Please fill in all required fields marked with *');
      return;
    }
    setToastMsg(`Message sent successfully! Thank you, ${firstName}. We will get back to you shortly.`);
    setShowToast(true);
    setFirstName(''); setLastName(''); setEmail('');
    setMessage(''); setCommentName(''); setMobNumber('');
  };

  const SOCIALS = [
    { label: 'Facebook',  href: siteData.contactDetails.social.facebook,  bg: '#1877f2', icon: <Facebook  size={20} /> },
    { label: 'Instagram', href: siteData.contactDetails.social.instagram, bg: '#e1306c', icon: <Instagram size={20} /> },
    { label: 'YouTube',   href: siteData.contactDetails.social.youtube,   bg: '#ff0000', icon: <Youtube   size={20} /> },
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-off)' }}>

      {/* ── Page Hero ── */}
      <section style={{
        background: 'linear-gradient(135deg, #011a10 0%, #047857 100%)',
        padding: '70px 0 80px', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div className="orb orb-1" style={{ opacity: 0.1 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span style={{
            display: 'inline-block',
            background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.3)',
            color: '#6ee7b7', padding: '6px 18px', borderRadius: '999px',
            fontSize: '0.78rem', fontWeight: 700, letterSpacing: '2px',
            textTransform: 'uppercase', marginBottom: '16px',
          }}>📞 Get in Touch</span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#ffffff', marginBottom: '12px' }}>
            {siteData.contactPage.heroTitle}
          </h1>
          <p style={{ color: '#a7f3d0', fontSize: '1.1rem', maxWidth: '660px', margin: '0 auto', fontWeight: 500, lineHeight: '1.7' }}>
            {siteData.contactPage.heroDesc}
          </p>
        </div>
      </section>

      {/* ── Quick Contact Cards ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.contactPage.getInTouchTitle}</h2>
          <p className="section-desc reveal">Reach out directly via phone or email for quick quotes and queries</p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px', maxWidth: '860px', margin: '0 auto',
          }}>
            {/* Call Card */}
            <div className="glass-card reveal" style={{ padding: '36px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'linear-gradient(135deg, #fffbeb, #fef3c7)', borderColor: '#fde68a' }}>
              <div style={{
                width: '70px', height: '70px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '20px', boxShadow: '0 8px 20px rgba(234,179,8,0.35)',
                animation: 'float 3.5s ease-in-out infinite',
              }}>
                <Phone size={28} style={{ color: '#022c22' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#011a10', marginBottom: '8px', fontWeight: 800 }}>Call Us</h3>
              <p style={{ color: '#1e3a2a', fontSize: '0.95rem', marginBottom: '22px', fontWeight: 500 }}>
                We are available 24/7 for terrace farm consulting
              </p>
              <a href={`tel:${siteData.contactDetails.phone}`} className="btn btn-call" style={{ width: '100%' }}>
                📞 Call {siteData.contactDetails.formattedPhone}
              </a>
            </div>

            {/* Email Card */}
            <div className="glass-card reveal" style={{ padding: '36px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'linear-gradient(135deg, #f0fdf6, #e8fdf2)', borderColor: '#b6e8cf' }}>
              <div style={{
                width: '70px', height: '70px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #059669, #047857)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '20px', boxShadow: '0 8px 20px rgba(5,150,105,0.35)',
                animation: 'float 4.5s ease-in-out infinite',
              }}>
                <Mail size={28} style={{ color: '#ffffff' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#011a10', marginBottom: '8px', fontWeight: 800 }}>Email Us</h3>
              <p style={{ color: '#1e3a2a', fontSize: '0.95rem', marginBottom: '22px', fontWeight: 500 }}>
                Write to us for partnerships, setup, and support quotes
              </p>
              <a href={`mailto:${siteData.contactDetails.email}`} className="btn btn-primary" style={{ width: '100%' }}>
                📧 Email Us Now
              </a>
            </div>

            {/* WhatsApp Card */}
            <div className="glass-card reveal" style={{ padding: '36px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'linear-gradient(135deg, #f0fdf9, #dcfdf7)', borderColor: '#a7f3d0' }}>
              <div style={{
                width: '70px', height: '70px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #25d366, #20ba5a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '20px', boxShadow: '0 8px 20px rgba(37,211,102,0.35)',
                animation: 'float 5s ease-in-out infinite',
              }}>
                <MessageCircle size={28} style={{ color: '#ffffff' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#011a10', marginBottom: '8px', fontWeight: 800 }}>WhatsApp</h3>
              <p style={{ color: '#1e3a2a', fontSize: '0.95rem', marginBottom: '22px', fontWeight: 500 }}>
                Quick chat with our experts for instant answers
              </p>
              <a href={siteData.contactDetails.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp" style={{ width: '100%' }}>
                📲 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Social Media ── */}
      <section className="section-padding-sm" style={{ background: 'var(--bg-off)', borderBottom: '1px solid #c8f0db' }}>
        <div className="container">
          <h3 className="reveal" style={{ fontSize: '1.5rem', textAlign: 'center', color: '#011a10', marginBottom: '28px', fontWeight: 800 }}>
            Follow Us on Social Media
          </h3>
          <div className="stagger" style={{ display: 'flex', justifyContent: 'center', gap: '18px', flexWrap: 'wrap' }}>
            {SOCIALS.map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank" rel="noreferrer"
                className="btn reveal"
                style={{
                  background: s.bg, color: '#fff',
                  padding: '11px 28px',
                  boxShadow: `0 4px 14px ${s.bg}55`,
                  transition: 'all 0.3s ease',
                  gap: '8px',
                }}
              >
                {s.icon}
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Form ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div
            className="reveal"
            style={{
              background: 'linear-gradient(135deg, #f8fffe, #f0fdf6)',
              borderRadius: 'var(--radius-md)',
              border: '2px solid #c8f0db',
              boxShadow: 'var(--shadow-lg)',
              padding: '44px 38px',
            }}
          >
            <h2 style={{ fontSize: '1.7rem', color: '#011a10', marginBottom: '8px', textAlign: 'center', fontWeight: 800 }}>
              Send Us a Message
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#3d6b52', marginBottom: '32px', textAlign: 'center', fontWeight: 500 }}>
              Fill out the form below and our terrace experts will schedule your consultation
            </p>

            <form onSubmit={handleFormSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div>
                  <label className="input-label" htmlFor="first-name">
                    First Name <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input type="text" id="first-name" className="input-control" value={firstName} onChange={(e) => setFirstName(e.target.value)} required placeholder="Your first name" />
                </div>
                <div>
                  <label className="input-label" htmlFor="last-name">
                    Last Name <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input type="text" id="last-name" className="input-control" value={lastName} onChange={(e) => setLastName(e.target.value)} required placeholder="Your last name" />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="email-address">
                  Email <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input type="email" id="email-address" className="input-control" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="your@email.com" />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="message-text">Comment or Message</label>
                <textarea id="message-text" className="input-control" rows="4" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your terrace, space size, and requirements..." />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="comment-name">Numbers: Comment Name</label>
                <input type="text" id="comment-name" className="input-control" value={commentName} onChange={(e) => setCommentName(e.target.value)} />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="mob-numbers">Mob Numbers:</label>
                <input type="number" id="mob-numbers" className="input-control" value={mobNumber} onChange={(e) => setMobNumber(e.target.value)} placeholder="Enter mobile number" />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '15px', marginTop: '8px', fontSize: '1rem' }}>
                <Send size={18} /> Submit Form
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="section-padding-sm" style={{ background: 'var(--bg-off)' }}>
        <div className="container">
          <h2 className="reveal" style={{ fontSize: '1.7rem', color: '#011a10', marginBottom: '10px', textAlign: 'center', fontWeight: 800 }}>
            Find Us Here
          </h2>
          <p className="reveal section-desc">SabjiBagicha central office location map</p>
          <div className="reveal" style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '2px solid #c8f0db' }}>
            <iframe
              src={siteData.contactPage.mapEmbedUrl}
              width="100%" height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SabjiBagicha Google Map Location"
            />
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="section hero-bg-animated" style={{ color: '#fff', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="reveal" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', color: '#ffffff', marginBottom: '24px' }}>
            {siteData.contactPage.ctaTitle}
          </h2>
          <a href={`tel:${siteData.contactDetails.phone}`} className="btn btn-call reveal" style={{ padding: '15px 38px', fontSize: '1.05rem' }}>
            📞 {siteData.contactPage.ctaBtnText}
          </a>
        </div>
      </section>

      {showToast && <Toast message={toastMsg} type="success" onClose={() => setShowToast(false)} />}

      <style>{`
        @media (max-width: 600px) {
          form > div[style*="gridTemplateColumns: '1fr 1fr'"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
