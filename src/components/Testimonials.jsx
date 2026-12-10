import { useState, useEffect, useRef } from 'react';
import { TESTIMONIALS } from '../data/siteData';

const GoogleG = () => (
  <svg viewBox="0 0 48 48" width="24" height="24">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.3 9 3.4l6.7-6.7C35.8 2.4 30.2 0 24 0 14.7 0 6.8 5.4 2.9 13.3l7.8 6C12.4 13.4 17.8 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8C43.6 37.9 46.5 31.6 46.5 24.5z"/>
    <path fill="#FBBC05" d="M10.7 28.7A14.6 14.6 0 0 1 9.5 24c0-1.6.3-3.2.7-4.7l-7.8-6A23.6 23.6 0 0 0 0 24c0 3.8.9 7.4 2.5 10.6l8.2-5.9z"/>
    <path fill="#34A853" d="M24 48c6.2 0 11.5-2 15.3-5.5l-7.5-5.8c-2.1 1.4-4.7 2.2-7.8 2.2-6.2 0-11.6-3.9-13.4-9.3l-8.2 5.9C6.8 42.6 14.7 48 24 48z"/>
  </svg>
);

const Stars = ({ count = 5 }) => (
  <div className="review-stars" style={{ display: 'flex', gap: '2px' }}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 20 20" fill={i < count ? '#F39C12' : '#e5e7eb'} width="16" height="16">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
    ))}
  </div>
);

function ReviewCard({ rev, isActive }) {
  return (
    <div className="review-card" style={{ background: 'white', borderRadius: '20px', padding: '28px', boxShadow: '0 4px 24px rgba(15,23,42,0.08)', border: `1px solid ${isActive ? 'rgba(230,126,34,0.2)' : 'rgba(15,23,42,0.05)'}`, transition: 'all 0.3s ease', transform: isActive ? 'scale(1.02)' : 'scale(1)' }}>
      <div className="review-card-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
        <div className="review-author" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src={rev.avatar} alt={rev.name} loading="lazy" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(230,126,34,0.3)' }}
            onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(rev.name)}&background=E67E22&color=fff`; }} />
          <div>
            <p style={{ fontWeight: 700, color: '#0F172A', fontSize: '15px', margin: 0 }}>{rev.name}</p>
            <p style={{ color: '#94A3B8', fontSize: '12px', margin: '2px 0 0' }}>{rev.timeAgo}</p>
          </div>
        </div>
        <GoogleG />
      </div>
      <Stars count={rev.stars} />
      <p className="review-text" style={{ color: '#475569', fontSize: '14px', lineHeight: 1.75, margin: '14px 0 16px' }}>{rev.review}</p>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(34,197,94,0.1)', borderRadius: '20px', padding: '4px 12px' }}>
        <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', display: 'block' }} />
        <span style={{ color: '#16a34a', fontSize: '11px', fontWeight: 600 }}>Verified Google Review</span>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const timer = useRef(null);
  const [paused, setPaused] = useState(false);

  const reset = () => {
    clearInterval(timer.current);
    if (!paused) timer.current = setInterval(() => setCurrent(c => (c + 1) % TESTIMONIALS.length), 5000);
  };

  useEffect(() => { if (!paused) reset(); return () => clearInterval(timer.current); }, [paused]);

  const goTo = (i) => { setCurrent(i); clearInterval(timer.current); timer.current = setInterval(() => setCurrent(c => (c + 1) % TESTIMONIALS.length), 5000); };

  return (
    <section className="testimonials-section" style={{ background: 'linear-gradient(135deg,#FEF9F3 0%,#FFF8EE 100%)', padding: '96px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>PATIENT REVIEWS</p>
          <h2 style={{ color: '#0F172A', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, marginBottom: '8px' }}>People Say The Nicest Things</h2>
          <p style={{ color: '#64748b', fontSize: '15px', marginBottom: '16px' }}>5.0 ★ Rated on Google — read real patient experiences</p>
          <div style={{ width: '56px', height: '3px', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', margin: '0 auto' }} />
        </div>

        {/* Desktop — 3 col */}
        <div style={{ display: 'none' }} className="testimonials-desktop">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px' }}>
            {TESTIMONIALS.map((rev, i) => <ReviewCard key={rev.id} rev={rev} isActive={i === current} />)}
          </div>
        </div>

        {/* Mobile — slider */}
        <div className="testimonials-mobile"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div style={{ maxWidth: '480px', margin: '0 auto' }}>
            <ReviewCard rev={TESTIMONIALS[current]} isActive={true} />
          </div>
          {/* Dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '28px' }}>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => goTo(i)} aria-label={`Review ${i+1}`}
                style={{ width: i === current ? '32px' : '10px', height: '10px', borderRadius: '5px', background: i === current ? '#E67E22' : '#CBD5E1', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
              />
            ))}
          </div>
        </div>

        {/* Google Reviews Link */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a
            href="https://www.google.com/search?q=Tattva+Dental+Care+Padmanabhanagar+Bangalore+reviews"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'white', color: '#0F172A', fontWeight: 700, fontSize: '14px',
              padding: '13px 26px', borderRadius: '50px', textDecoration: 'none',
              border: '1.5px solid rgba(15,23,42,0.12)',
              boxShadow: '0 4px 18px rgba(15,23,42,0.06)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#E67E22'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(15,23,42,0.12)'; e.currentTarget.style.transform = ''; }}
          >
            <GoogleG />
            <span>View All Reviews on Google →</span>
          </a>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) { .testimonials-desktop { display: block !important; } .testimonials-mobile { display: none !important; } }
        @media (max-width: 767px) {
          .testimonials-section { padding: 56px 16px !important; }
          .testimonials-desktop { display: none !important; }
          .testimonials-mobile { display: block !important; }
          .testimonials-mobile .review-card { text-align: center !important; padding: 24px 20px !important; }
          .testimonials-mobile .review-text { text-align: justify !important; text-justify: inter-word; }
          .testimonials-mobile .review-card-head { flex-direction: column !important; align-items: center !important; gap: 10px !important; }
          .testimonials-mobile .review-author { flex-direction: column !important; align-items: center !important; text-align: center !important; }
          .testimonials-mobile .review-stars { justify-content: center !important; }
        }
      `}</style>
    </section>
  );
}
