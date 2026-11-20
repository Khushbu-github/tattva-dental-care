import { useRef, useEffect } from 'react';
import { CLINIC_INFO } from '../data/siteData';

const creds = [
  'BDS & MDS — Qualified Dental Specialist',
  '10+ Years of Clinical Experience',
  'Expert in Cosmetic & Restorative Dentistry',
  'Painless Treatment Advocate',
  'Modern Laser & Digital Dentistry',
];

export default function DoctorSection({ onBookClick }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  return (
    <section style={{ background: 'linear-gradient(135deg,#0F172A 0%,#1E293B 100%)', padding: '96px 24px', overflow: 'hidden' }}>
      {/* Gold glow */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(230,126,34,0.08) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div ref={ref} className="reveal" style={{ maxWidth: '1140px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '64px', alignItems: 'center', position: 'relative', zIndex: 1 }}>

        {/* Doctor image */}
        <div style={{ flex: '0 0 auto', position: 'relative' }}>
          <div style={{ width: 'clamp(240px,30vw,320px)', height: 'clamp(300px,38vw,420px)', borderRadius: '32px', overflow: 'hidden', background: 'linear-gradient(135deg,rgba(230,126,34,0.15),rgba(243,156,18,0.08))', border: '2px solid rgba(230,126,34,0.25)', boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(230,126,34,0.1)', position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=640&h=840&fit=crop&auto=format&q=80"
              alt="Dr. Archana Bhat"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              onError={e => {
                e.target.onerror = null;
                const raw = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="420" viewBox="0 0 320 420"><defs><linearGradient id="d" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0F172A"/><stop offset="100%" stop-color="#1E293B"/></linearGradient><linearGradient id="coat" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f0f4ff"/><stop offset="100%" stop-color="#dce4f5"/></linearGradient></defs><rect width="320" height="420" fill="url(#d)"/><circle cx="260" cy="80" r="100" fill="rgba(230,126,34,0.07)"/><circle cx="60" cy="360" r="80" fill="rgba(20,184,166,0.05)"/><circle cx="160" cy="118" r="58" fill="#1E3A5F"/><circle cx="160" cy="104" r="46" fill="#F5CBA7"/><ellipse cx="160" cy="94" rx="22" ry="26" fill="#F0A87E"/><rect x="90" y="175" width="140" height="180" rx="20" fill="url(#coat)"/><rect x="145" y="175" width="30" height="180" fill="#DCE4F5"/><circle cx="140" cy="210" r="5" fill="#E67E22"/><circle cx="180" cy="210" r="5" fill="#E67E22"/><rect x="100" y="230" width="30" height="4" rx="2" fill="rgba(0,0,0,0.1)"/><text x="160" y="385" text-anchor="middle" font-family="Arial" font-size="14" font-weight="800" fill="#F39C12">Dr. Archana Bhat</text><text x="160" y="405" text-anchor="middle" font-family="Arial" font-size="11" fill="rgba(255,255,255,0.5)">BDS, MDS</text></svg>`;
                e.target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(raw)}`;
              }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.5) 0%, transparent 60%)' }} />
          </div>

          {/* Floating name badge */}
          <div style={{ position: 'absolute', bottom: '-18px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#E67E22,#F39C12)', borderRadius: '16px', padding: '14px 22px', textAlign: 'center', boxShadow: '0 8px 28px rgba(230,126,34,0.45)', whiteSpace: 'nowrap', minWidth: '200px' }}>
            <p style={{ color: 'white', fontWeight: 800, fontSize: '15px', margin: 0 }}>Dr. Archana Bhat</p>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '12px', marginTop: '2px', fontWeight: 500 }}>BDS, MDS — Dental Specialist</p>
          </div>
        </div>

        {/* Right content */}
        <div style={{ flex: '1 1 300px', paddingTop: '20px' }}>
          <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>MEET YOUR DOCTOR</p>
          <h2 style={{ color: 'white', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '8px' }}>
            Led By The Best,<br />
            <span style={{ background: 'linear-gradient(135deg,#E67E22,#F39C12)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Dr. Archana Bhat</span>
          </h2>
          <div style={{ width: '56px', height: '3px', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', marginBottom: '24px' }} />

          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '15px', lineHeight: 1.8, marginBottom: '28px' }}>
            With over 10 years of clinical excellence, Dr. Archana Bhat brings a compassionate touch and deep expertise to every patient. Specializing in cosmetic, restorative, and pediatric dentistry, she has transformed thousands of smiles across Bangalore.
          </p>

          {/* Credential list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
            {creds.map(c => (
              <div key={c} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(230,126,34,0.15)', border: '1px solid rgba(230,126,34,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#E67E22" strokeWidth="2.5" width="12" height="12"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px', fontWeight: 500 }}>{c}</span>
              </div>
            ))}
          </div>

          <button onClick={onBookClick}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'linear-gradient(135deg,#E67E22,#F39C12)', color: 'white',
              fontWeight: 700, fontSize: '15px', padding: '16px 32px', borderRadius: '50px',
              border: 'none', cursor: 'pointer', boxShadow: '0 4px 20px rgba(230,126,34,0.4)',
              animation: 'float 3s ease-in-out infinite', transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.animationPlayState='paused'; e.currentTarget.style.transform='translateY(-3px) scale(1.04)'; e.currentTarget.style.boxShadow='0 12px 36px rgba(230,126,34,0.55)'; }}
            onMouseLeave={e => { e.currentTarget.style.animationPlayState='running'; e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 4px 20px rgba(230,126,34,0.4)'; }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" width="17" height="17"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Book Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
