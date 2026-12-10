import { useRef, useEffect } from 'react';
import { CLINIC_INFO } from '../data/siteData';
import doctorImg from '../assets/doctor.png';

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
    <section className="doctor-section" style={{ position: 'relative', background: 'linear-gradient(135deg,#0F172A 0%,#1E293B 100%)', padding: '96px 24px', overflow: 'hidden' }}>
      {/* Gold glow */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(230,126,34,0.08) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div ref={ref} className="reveal doctor-wrap" style={{ maxWidth: '1140px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '64px', alignItems: 'center', position: 'relative', zIndex: 1 }}>

        {/* Doctor image */}
        <div className="doctor-img-col" style={{ flex: '0 0 auto', position: 'relative', paddingBottom: '28px' }}>
          {/* Decorative glow rings behind the image */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -52%)',
            width: 'min(400px, 90vw)', height: 'min(400px, 90vw)',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(230,126,34,0.22) 0%, rgba(243,156,18,0.10) 45%, transparent 70%)',
            filter: 'blur(2px)',
            zIndex: 0,
          }} />
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -52%)',
            width: 'min(360px, 82vw)', height: 'min(360px, 82vw)',
            borderRadius: '50%',
            border: '2px dashed rgba(230,126,34,0.30)',
            animation: 'spin 20s linear infinite',
            zIndex: 0,
          }} />
          {/* Image frame */}
          <div style={{
            position: 'relative', zIndex: 1,
            width: 'clamp(240px,30vw,320px)', height: 'clamp(300px,38vw,420px)',
            borderRadius: '32px 32px 32px 32px',
            overflow: 'hidden',
            background: 'linear-gradient(160deg, #E67E22 0%, #F39C12 40%, #1E293B 100%)',
            border: '3px solid rgba(230,126,34,0.55)',
            boxShadow: '0 0 0 6px rgba(230,126,34,0.08), 0 0 0 14px rgba(230,126,34,0.04), 0 32px 80px rgba(230,126,34,0.30), 0 8px 32px rgba(0,0,0,0.5)',
          }}>
            <img
              src={doctorImg}
              alt="Dr. Archana Bhat — Dentist at Tattva Dental Care"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              loading="lazy"
            />
            {/* subtle vignette at bottom */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.45) 0%, transparent 55%)' }} />
          </div>

          {/* Floating name badge */}
          <div style={{ position: 'absolute', bottom: '0px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#E67E22,#F39C12)', borderRadius: '16px', padding: '14px 22px', textAlign: 'center', boxShadow: '0 8px 28px rgba(230,126,34,0.45)', whiteSpace: 'nowrap', minWidth: '200px', zIndex: 2 }}>
            <p style={{ color: 'white', fontWeight: 800, fontSize: '15px', margin: 0 }}>Dr. Archana Bhat</p>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '12px', marginTop: '2px', fontWeight: 500 }}>BDS, MDS — Dental Specialist</p>
          </div>
        </div>

        {/* Right content */}
        <div className="doctor-info-col" style={{ flex: '1 1 300px', paddingTop: '20px' }}>
          <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>MEET YOUR DOCTOR</p>
          <h2 style={{ color: 'white', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '8px' }}>
            Led By The Best,<br />
            <span style={{ background: 'linear-gradient(135deg,#E67E22,#F39C12)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Dr. Archana Bhat</span>
          </h2>
          <div className="doctor-divider" style={{ width: '56px', height: '3px', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', marginBottom: '24px' }} />

          <p className="doctor-bio" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '15px', lineHeight: 1.8, marginBottom: '28px' }}>
            With over 10 years of clinical excellence, Dr. Archana Bhat brings a compassionate touch and deep expertise to every patient. Specializing in cosmetic, restorative, and pediatric dentistry, she has transformed thousands of smiles across Bangalore.
          </p>

          {/* Credential list */}
          <div className="doctor-creds" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
            {creds.map(c => (
              <div key={c} className="doctor-creds-item" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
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
      <style>{`
        @media (max-width: 900px) {
          .doctor-section { padding: 64px 16px !important; }
          .doctor-wrap { flex-direction: column !important; align-items: center !important; text-align: center !important; gap: 36px !important; }
          .doctor-img-col { margin: 0 auto !important; display: flex; flex-direction: column; align-items: center; }
          .doctor-info-col { flex: 1 1 100% !important; width: 100% !important; padding-top: 8px !important; display: flex; flex-direction: column; align-items: center; text-align: center; }
          .doctor-bio { text-align: justify !important; text-justify: inter-word; width: 100%; }
          .doctor-divider { margin: 0 auto 24px !important; }
          .doctor-creds { width: fit-content !important; max-width: 100% !important; align-items: flex-start !important; margin: 0 auto 32px !important; }
          .doctor-creds-item { justify-content: flex-start !important; text-align: left !important; }
        }
      `}</style>
    </section>
  );
}
