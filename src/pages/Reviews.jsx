import React, { useState } from 'react';
import { Star, Calendar, User, ChevronDown } from 'lucide-react';
import { siteData } from '../data/siteData';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import Toast from '../components/Toast';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Reviews() {
  useScrollReveal();

  const [reviewsList, setReviewsList] = useState(siteData.reviewsPage.liveReviews);
  const [activeFaq, setActiveFaq]     = useState(null);
  const [rating, setRating]           = useState(5);
  const [title, setTitle]             = useState('');
  const [content, setContent]         = useState('');
  const [name, setName]               = useState('');
  const [email, setEmail]             = useState('');
  const [agreed, setAgreed]           = useState(false);
  const [showToast, setShowToast]     = useState(false);
  const [toastMsg, setToastMsg]       = useState('');

  const handleToggleFaq = (i) => setActiveFaq(activeFaq === i ? null : i);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!name || !email || !title || !content || !agreed) {
      alert('Please fill in all required fields and accept the terms.');
      return;
    }
    const newReview = {
      author: name, title,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      rating, text: content,
    };
    setReviewsList([newReview, ...reviewsList]);
    setToastMsg('Thank you! Your review has been submitted and posted live.');
    setShowToast(true);
    setTitle(''); setContent(''); setName(''); setEmail(''); setAgreed(false); setRating(5);
  };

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
          }}>⭐ Customer Stories</span>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#ffffff', marginBottom: '12px' }}>
            {siteData.reviewsPage.heroTitle}
          </h1>
          <p style={{ color: '#a7f3d0', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
            {siteData.reviewsPage.heroDesc}
          </p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="section-padding-sm" style={{ background: '#ffffff', borderBottom: '1px solid #c8f0db' }}>
        <div className="container">
          <div className="stagger grid-mobile-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', textAlign: 'center' }}>
            {siteData.reviewsPage.stats.map((stat, i) => (
              <div
                key={i}
                className="reveal"
                style={{
                  padding: '28px 20px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, #f0fdf6, #e8fdf2)',
                  border: '2px solid #b6e8cf',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ fontSize: '2.4rem', marginBottom: '8px', animation: `float 4s ease-in-out ${i * 0.5}s infinite` }}>
                  {stat.icon}
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#011a10', fontFamily: 'var(--font-secondary)' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#1e3a2a', fontWeight: 700, marginTop: '4px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Before & After ── */}
      <section className="section" style={{ background: 'var(--bg-off)' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.reviewsPage.beforeAfterTitle}</h2>
          <p className="section-desc reveal">
            Drag the interactive slider below to see the green transformation
          </p>
          <div className="reveal">
            <BeforeAfterSlider
              beforeImg={siteData.reviewsPage.beforeAfter.beforeImg}
              afterImg={siteData.reviewsPage.beforeAfter.afterImg}
            />
          </div>
        </div>
      </section>

      {/* ── Video Testimonial ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="section-title reveal">{siteData.reviewsPage.videoTestimonialsTitle}</h2>
          <p className="section-desc reveal">Watch customer experiences on YouTube</p>
          <div className="video-container reveal">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="SabjiBagicha Video Testimonial"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ── Customer Story ── */}
      <section className="section" style={{ background: 'var(--bg-off)' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.reviewsPage.customerStoryTitle}</h2>
          <p className="section-desc reveal">Real economic benefits reported by families in Pune</p>
          <div className="reveal" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{
              background: '#ffffff',
              border: '2px solid #c8f0db',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              overflow: 'hidden',
            }}>
              <div className="grid-mobile-stack" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '0', alignItems: 'stretch',
              }}>
                <img
                  src={siteData.reviewsPage.customerStory.img}
                  alt="Customer Garden"
                  style={{ width: '100%', height: '280px', objectFit: 'cover' }}
                />
                <div style={{ padding: '36px' }}>
                  <h3 style={{ fontSize: '1.4rem', color: '#011a10', marginBottom: '14px', fontWeight: 800 }}>
                    {siteData.reviewsPage.customerStory.title}
                  </h3>
                  <p style={{ color: '#1e3a2a', fontSize: '1rem', lineHeight: '1.8', fontWeight: 500, marginBottom: '22px' }}>
                    {siteData.reviewsPage.customerStory.desc}
                  </p>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
                    color: '#011a10',
                    padding: '10px 20px', borderRadius: '999px',
                    fontWeight: 800, fontSize: '0.92rem',
                    border: '2px solid #6ee7b7',
                  }}>
                    💰 Saves ₹42,000 / Year
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Customer Reviews Cards ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <h2 className="section-title reveal">{siteData.reviewsPage.customerReviewsTitle}</h2>
          <p className="section-desc reveal">Verified testimonials from customer terrace setups</p>
          <div className="stagger grid-mobile-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '28px' }}>
            {siteData.reviewsPage.customerReviews.map((rev, i) => (
              <div
                key={i}
                className="glass-card reveal"
                style={{ padding: '32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#f8fffe' }}
              >
                <img
                  src={rev.img} alt={rev.name}
                  style={{
                    width: '84px', height: '84px', borderRadius: '50%',
                    objectFit: 'cover', marginBottom: '16px',
                    border: '4px solid #6ee7b7',
                    boxShadow: '0 0 16px rgba(16,185,129,0.25)',
                  }}
                />
                <div style={{ display: 'flex', gap: '3px', marginBottom: '14px' }}>
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={16} fill={si < rev.stars ? '#eab308' : 'none'} style={{ color: si < rev.stars ? '#eab308' : '#d1d5db' }} />
                  ))}
                </div>
                <p style={{ fontStyle: 'italic', color: '#0a1a10', fontSize: '0.97rem', lineHeight: '1.7', marginBottom: '18px', flexGrow: 1, fontWeight: 600 }}>
                  {rev.text}
                </p>
                <span style={{ fontWeight: 800, color: '#047857', fontSize: '0.9rem', fontFamily: 'var(--font-secondary)' }}>
                  {rev.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live Reviews + Submit Form ── */}
      <section className="section" style={{ background: 'var(--bg-off)' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <h2 className="section-title reveal">{siteData.reviewsPage.liveReviewsTitle}</h2>
          <p className="section-desc reveal">Reviews posted directly by our users</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '50px' }}>
            {reviewsList.map((rev, i) => (
              <div
                key={i}
                className="reveal"
                style={{
                  padding: '26px', background: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  border: '1.5px solid #c8f0db',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', color: '#011a10', fontWeight: 800 }}>{rev.title}</h3>
                    <div style={{ display: 'flex', gap: '2px', marginTop: '5px' }}>
                      {[...Array(5)].map((_, si) => (
                        <Star key={si} size={13} fill={si < rev.rating ? '#eab308' : 'none'} style={{ color: si < rev.rating ? '#eab308' : '#d1d5db' }} />
                      ))}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#5a8a70', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
                    <Calendar size={12} />
                    {rev.date}
                  </div>
                </div>
                <p style={{ color: '#1e3a2a', fontSize: '0.96rem', lineHeight: '1.7', marginBottom: '12px', fontWeight: 500 }}>
                  {rev.text}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#059669' }}>
                  <User size={13} />
                  {rev.author}
                </div>
              </div>
            ))}
          </div>

          {/* Submit Form */}
          <div
            className="reveal"
            style={{
              background: '#ffffff', borderRadius: 'var(--radius-md)',
              border: '2px solid #c8f0db', boxShadow: 'var(--shadow-md)',
              padding: '38px 32px',
            }}
          >
            <h3 style={{ fontSize: '1.35rem', color: '#011a10', marginBottom: '8px', textAlign: 'center', fontWeight: 800 }}>
              Share Your Experience 🌟
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#3d6b52', marginBottom: '28px', textAlign: 'center', fontWeight: 500 }}>
              We value your organic terrace farming feedback! Write a live review.
            </p>
            <form onSubmit={handleSubmitReview}>
              <div className="input-group">
                <label className="input-label">Your Overall Rating:</label>
                <div style={{ display: 'flex', gap: '8px', cursor: 'pointer' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button type="button" key={star} onClick={() => setRating(star)} style={{ cursor: 'pointer', padding: '2px', background: 'none', border: 'none' }}>
                      <Star size={28} fill={star <= rating ? '#eab308' : 'none'} style={{ color: star <= rating ? '#eab308' : '#cbd5e1', transition: 'all 0.2s ease' }} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="review-title">Title of your review:</label>
                <input type="text" id="review-title" className="input-control" placeholder="Summarize your review or highlight an interesting detail" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="review-content">Your review:</label>
                <textarea id="review-content" className="input-control" rows="4" placeholder="Tell people your genuine review about our setup and weekly assistance" value={content} onChange={(e) => setContent(e.target.value)} required />
              </div>
              <div className="grid-mobile-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                <div>
                  <label className="input-label" htmlFor="review-name">Your name:</label>
                  <input type="text" id="review-name" className="input-control" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div>
                  <label className="input-label" htmlFor="review-email">Your email:</label>
                  <input type="email" id="review-email" className="input-control" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '24px' }}>
                <input type="checkbox" id="agree-checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ marginTop: '4px', cursor: 'pointer', width: '18px', height: '18px', accentColor: '#059669' }} required />
                <label htmlFor="agree-checkbox" style={{ fontSize: '0.88rem', color: '#1e3a2a', cursor: 'pointer', fontWeight: 600 }}>
                  This review is based on my own experience and is my genuine opinion.
                </label>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
                Submit Review ✨
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── FAQ Accordion ── */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <h2 className="section-title reveal">{siteData.reviewsPage.faqTitle}</h2>
          <p className="section-desc reveal">
            Frequently asked questions about maintenance, timeframe, and pesticide-free guarantee
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {siteData.reviewsPage.faqs.map((faq, i) => (
              <div
                key={i}
                className="reveal"
                style={{
                  background: activeFaq === i ? '#f0fdf6' : '#f8fffe',
                  borderRadius: 'var(--radius-sm)',
                  border: `2px solid ${activeFaq === i ? '#6ee7b7' : '#c8f0db'}`,
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  boxShadow: activeFaq === i ? 'var(--shadow-md)' : 'none',
                }}
              >
                <button
                  onClick={() => handleToggleFaq(i)}
                  style={{
                    width: '100%', padding: '20px 24px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    fontWeight: 700, fontSize: '1.03rem', textAlign: 'left',
                    cursor: 'pointer', background: 'none', border: 'none',
                    color: activeFaq === i ? '#047857' : '#011a10',
                    fontFamily: 'var(--font-secondary)',
                  }}
                >
                  {faq.q}
                  <ChevronDown
                    size={20}
                    style={{
                      transform: activeFaq === i ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      color: '#059669', flexShrink: 0, marginLeft: '12px',
                    }}
                  />
                </button>
                {activeFaq === i && (
                  <div style={{
                    padding: '0 24px 22px 24px',
                    color: '#1e3a2a', fontSize: '0.97rem', lineHeight: '1.7',
                    fontWeight: 500, animation: 'fadeIn 0.25s ease-out',
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {showToast && <Toast message={toastMsg} type="success" onClose={() => setShowToast(false)} />}
    </div>
  );
}
