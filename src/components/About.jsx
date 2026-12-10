import { useEffect, useRef } from 'react';

const checks = ['Painless & Gentle Procedures', 'Comprehensive Family Dentistry', 'Modern Sterilization Standards', 'Mon – Sat Open (Sunday Holiday)'];

export default function About({ onReadMoreClick }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="about-section" style={{ background: '#F8FAFC', padding: '96px 24px', overflow: 'hidden' }}>
      <div ref={ref} className="reveal about-wrap" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '64px', alignItems: 'center' }}>

        {/* Left text */}
        <div className="about-text" style={{ flex: '1 1 280px' }}>
          <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>TOP DENTAL CLINIC IN BANGALORE</p>
          <h2 style={{ color: '#0F172A', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '20px' }}>
            About <span style={{ background: 'linear-gradient(135deg,#E67E22,#F39C12)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Tattva Dental</span>
          </h2>
          {/* Gold line */}
          <div className="about-divider" style={{ width: '56px', height: '3px', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', marginBottom: '24px' }} />

          <p className="about-desc" style={{ color: '#475569', lineHeight: 1.85, fontSize: '15.5px', marginBottom: '28px' }}>
            <strong style={{ color: '#0F172A' }}>Tattva Dental</strong>, led by{' '}
            <strong style={{ color: '#E67E22' }}>Dr. Archana Bhat (BDS, MDS)</strong>, is dedicated to providing advanced, compassionate, and ethical dental care in a calm and welcoming environment. With years of experience and a passion for precision, Dr. Archana offers personalized treatments ranging from preventive care and cosmetic dentistry to root canals and dental implants. At Tattva Dental, we focus on patient comfort, modern techniques, and long-lasting results, because your smile deserves the very best.
          </p>

          {/* Checkmarks */}
          <div className="about-checks" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '12px', marginBottom: '36px' }}>
            {checks.map(c => (
              <div key={c} className="about-check-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'linear-gradient(135deg,#E67E22,#F39C12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.8" width="12" height="12"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <span style={{ color: '#334155', fontSize: '14px', fontWeight: 500 }}>{c}</span>
              </div>
            ))}
          </div>

          <button onClick={onReadMoreClick}
            className="btn-gold"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '14px', letterSpacing: '0.5px' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(230,126,34,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(230,126,34,0.35)'; }}
          >
            Read More About Us
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" width="15" height="15"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>

        {/* Right photos grid */}
        <div className="about-photos" style={{ flex: '1 1 280px', position: 'relative' }}>
          {/* Dot decoration */}
          <div className="about-dots" style={{ position: 'absolute', top: '-16px', right: '-16px', display: 'grid', gridTemplateColumns: 'repeat(6,10px)', gap: '7px', zIndex: 0, opacity: 0.5 }}>
            {Array.from({ length: 30 }).map((_, i) => <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#E67E22' }} />)}
          </div>

          <div className="about-photos-grid" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {/* Large image */}
            <div style={{ borderRadius: '16px', overflow: 'hidden', height: '280px', boxShadow: '0 12px 40px rgba(15,23,42,0.15)', gridRow: '1 / 3' }}>
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=500&h=560&fit=crop&auto=format&q=80" alt="Tattva Dental Clinic" loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => {
                  e.target.onerror = null;
                  const raw = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="560" viewBox="0 0 300 560"><defs><linearGradient id="a" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1A5276"/><stop offset="100%" stop-color="#154360"/></linearGradient></defs><rect width="300" height="560" fill="url(#a)"/><circle cx="240" cy="60" r="90" fill="rgba(255,255,255,0.05)"/><circle cx="60" cy="480" r="70" fill="rgba(20,184,166,0.07)"/><rect x="40" y="140" width="220" height="140" rx="12" fill="rgba(255,255,255,0.08)"/><rect x="60" y="160" width="80" height="100" rx="8" fill="rgba(255,255,255,0.1)"/><rect x="160" y="170" width="80" height="40" rx="6" fill="rgba(255,255,255,0.08)"/><rect x="160" y="220" width="80" height="20" rx="4" fill="rgba(255,255,255,0.06)"/><rect x="40" y="300" width="220" height="2" fill="rgba(255,255,255,0.1)"/><text x="150" y="380" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#F39C12">Tattva Dental Care</text><text x="150" y="410" text-anchor="middle" font-family="Arial" font-size="13" fill="rgba(255,255,255,0.6)">Modern Dental Clinic</text><text x="150" y="435" text-anchor="middle" font-family="Arial" font-size="12" fill="rgba(255,255,255,0.4)">Padmanabhanagar, Bangalore</text></svg>`;
                  e.target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(raw)}`;
                }} />
            </div>

            {/* Top right image */}
            <div style={{ borderRadius: '16px', overflow: 'hidden', height: '132px', boxShadow: '0 8px 24px rgba(15,23,42,0.1)' }}>
              <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=264&fit=crop&auto=format&q=80" alt="Reception" loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => {
                  e.target.onerror = null;
                  const raw = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="264" viewBox="0 0 400 264"><defs><linearGradient id="b" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#6C3483"/><stop offset="100%" stop-color="#4A235A"/></linearGradient></defs><rect width="400" height="264" fill="url(#b)"/><circle cx="340" cy="40" r="80" fill="rgba(255,255,255,0.05)"/><rect x="30" y="80" width="340" height="80" rx="10" fill="rgba(255,255,255,0.08)"/><rect x="50" y="100" width="60" height="40" rx="6" fill="rgba(255,255,255,0.12)"/><rect x="130" y="110" width="120" height="10" rx="3" fill="rgba(255,255,255,0.1)"/><rect x="130" y="128" width="80" height="8" rx="3" fill="rgba(255,255,255,0.07)"/><text x="200" y="210" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#F39C12">Reception Area</text></svg>`;
                  e.target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(raw)}`;
                }} />
            </div>

            {/* Years badge */}
            <div style={{ borderRadius: '16px', height: '132px', background: 'linear-gradient(135deg,#E67E22,#F39C12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(230,126,34,0.4)' }}>
              <span style={{ color: 'white', fontWeight: 900, fontSize: '2.6rem', lineHeight: 1 }}>10+</span>
              <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px', textAlign: 'center' }}>Years<br/>Experience</span>
            </div>
          </div>
        </div>

      </div>
      <style>{`
        @media (max-width: 900px) {
          .about-section { padding: 64px 16px !important; }
          .about-wrap { flex-direction: column !important; align-items: center !important; gap: 40px !important; }
          .about-text { text-align: center !important; display: flex; flex-direction: column; align-items: center; width: 100%; }
          .about-desc { text-align: justify !important; text-justify: inter-word; width: 100%; }
          .about-divider { margin: 0 auto 24px !important; }
          .about-checks { width: fit-content !important; max-width: 100%; margin: 0 auto 32px !important; justify-items: start !important; }
          .about-check-item { justify-content: flex-start !important; text-align: left !important; }
          .about-photos { width: 100% !important; max-width: 480px; margin: 0 auto !important; }
          .about-dots { right: 4px !important; top: -10px !important; }
        }
        @media (max-width: 480px) {
          .about-photos-grid { gap: 10px !important; }
          .about-checks { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
