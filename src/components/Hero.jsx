import { useEffect, useState, useRef } from 'react';
import heroImg from "../assets/hero.png";

const SERVICES = [
  { label: 'Root Canal', icon: '🦷' },
  { label: 'Dental Implants', icon: '🔬' },
  { label: 'Invisalign', icon: '😁' },
  { label: 'Teeth Whitening', icon: '⭐' },
  { label: 'Smile Designing', icon: '😊' },
  { label: 'Laser Therapy', icon: '⚡' },
];

const STATS = [
  { value: '10+', label: 'Years', sub: 'Experience' },
  { value: '5K+', label: 'Happy', sub: 'Patients' },
  { value: '13+', label: 'Expert', sub: 'Services' },
  { value: '5.0', label: 'Google', sub: 'Rating ★' },
];

export default function Hero({ onDetailsClick }) {
  const [tick, setTick] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setTick(i => (i + 1) % SERVICES.length), 3000);
    return () => clearInterval(iv);
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  const fly = (delay = 0) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.96)',
    transition: `opacity 0.75s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.75s cubic-bezier(.22,1,.36,1) ${delay}s`,
  });

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        background: '#ffffff',
      }}
    >
      {/* ── ANIMATED BACKGROUND ── */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 70% 40%, #0D1B3E 0%, #03060D 65%)', zIndex: 0 }} />

      <div style={{
        position: 'absolute', top: '-10%', right: '-5%', width: '55vw', height: '55vw',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(230,126,34,0.18) 0%, rgba(230,126,34,0.04) 50%, transparent 70%)',
        filter: 'blur(60px)', zIndex: 0, animation: 'orbPulse 7s ease-in-out infinite',
        transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
        transition: 'transform 0.6s ease',
      }} />
      <div style={{
        position: 'absolute', bottom: '-20%', left: '-10%', width: '50vw', height: '50vw',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(20,184,166,0.12) 0%, transparent 65%)',
        filter: 'blur(80px)', zIndex: 0, animation: 'orbPulse 9s ease-in-out 2s infinite reverse',
      }} />
      <div style={{
        position: 'absolute', top: '40%', left: '40%', width: '30vw', height: '30vw',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
        filter: 'blur(60px)', zIndex: 0,
      }} />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, opacity: 0.03,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
      }} />

      {/* Top glowing line */}
      <div style={{
        position: 'absolute', top: 0, left: '20%', right: '20%', height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(230,126,34,0.6), rgba(243,156,18,0.8), rgba(230,126,34,0.6), transparent)',
        zIndex: 1,
      }} />

      {/* ── MAIN CONTENT ── */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center',
        maxWidth: '1300px', margin: '0 auto', width: '100%',
        padding: '100px 48px 60px',
        position: 'relative', zIndex: 2,
        gap: '60px',
      }} className="hero-main">

        {/* ══ LEFT COLUMN ══ */}
        <div className="hero-left" style={{ flex: '1 1 52%', display: 'flex', flexDirection: 'column', gap: '0' }}>

          {/* Top badge */}
          <div style={{ marginBottom: '24px', ...fly(0) }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(230,126,34,0.12)', border: '1px solid rgba(230,126,34,0.3)',
              borderRadius: '100px', padding: '7px 18px',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E67E22', animation: 'liveDot 2s infinite', display: 'inline-block' }} />
              <span style={{ color: '#F39C12', fontSize: '11px', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase' }}>
                Bangalore's #1 Dental Clinic
              </span>
            </span>
          </div>

          {/* Main Headline */}
          <div style={{ marginBottom: '24px', ...fly(0.1) }}>
            <h1 style={{
              fontWeight: 900, margin: 0, lineHeight: 1.0, letterSpacing: '-0.03em',
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            }}>
              <span style={{ display: 'block', color: 'rgba(255,255,255,0.92)' }}>Transform</span>
              <span style={{
                display: 'block',
                background: 'linear-gradient(100deg, #F39C12 0%, #E67E22 40%, #FF8C42 80%, #FFB347 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>Your Smile,</span>
              <span style={{ display: 'block', color: 'rgba(255,255,255,0.88)' }}>Transform</span>
              <span style={{
                display: 'block',
                WebkitTextStroke: '2px rgba(230,126,34,0.7)',
                color: 'transparent',
                letterSpacing: '-0.02em',
              }}>Your Life.</span>
            </h1>
          </div>

          {/* Animated services ticker */}
          <div className="hero-ticker" style={{ marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', ...fly(0.2) }}>
            <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '13px', fontWeight: 500, flexShrink: 0 }}>Specialising in</span>
            <div style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '100px', padding: '7px 20px',
              display: 'flex', alignItems: 'center', gap: '8px',
              minWidth: '200px',
            }}>
              <span style={{ fontSize: '15px' }}>{SERVICES[tick].icon}</span>
              <span key={tick} style={{
                color: '#F39C12', fontWeight: 700, fontSize: '13px',
                animation: 'tickIn 0.4s cubic-bezier(.22,1,.36,1)',
              }}>
                {SERVICES[tick].label}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="hero-desc" style={{
            color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(0.9rem,1.8vw,1rem)',
            lineHeight: 1.9, maxWidth: '460px', marginBottom: '40px',
            ...fly(0.28),
          }}>
            Expert care by <strong style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 700 }}>Dr. Archana Bhat (BDS, MDS)</strong> —
            your gentle dental experience in the heart of Bengaluru.
          </p>

          {/* CTA Buttons */}
          <div className="hero-ctas" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '56px', ...fly(0.36) }}>
            <a
              href={`https://wa.me/917676104362?text=${encodeURIComponent("Hi, I'd like to book an appointment at Tattva Dental Care")}`}
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                background: 'linear-gradient(135deg, #E67E22 0%, #F39C12 100%)',
                color: 'white', fontWeight: 800, fontSize: '14.5px',
                padding: '16px 32px', borderRadius: '100px', textDecoration: 'none',
                boxShadow: '0 8px 32px rgba(230,126,34,0.35)',
                transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(230,126,34,0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(230,126,34,0.35)';
              }}
            >
              <span style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)',
                animation: 'shimmerBtn 3s infinite',
              }} />
              <svg viewBox="0 0 24 24" fill="white" width="18" height="18" style={{ position: 'relative' }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.991.579 3.847 1.574 5.41L2 22l4.698-1.549A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
              </svg>
              <span style={{ position: 'relative' }}>Book Your Appointment</span>
            </a>

            <button
              onClick={onDetailsClick}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.85)',
                fontWeight: 700, fontSize: '14.5px', padding: '16px 28px', borderRadius: '100px',
                border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                e.currentTarget.style.borderColor = 'rgba(230,126,34,0.4)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.transform = '';
              }}
            >
              Explore Treatments
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="15" height="15">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>

          {/* Social proof row */}
          <div className="hero-proof" style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', ...fly(0.44) }}>
            <div style={{ display: 'flex' }}>
              {['E67E22', '14B8A6', '6366F1', '0F172A'].map((c, i) => (
                <div key={c} style={{
                  width: '34px', height: '34px', borderRadius: '50%',
                  background: `linear-gradient(135deg, #${c}, #${c}99)`,
                  border: '2.5px solid #03060D', marginLeft: i ? '-10px' : '0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '12px', fontWeight: 700, color: 'white',
                }}>
                  {['B', 'T', 'P', '+'][i]}
                </div>
              ))}
            </div>
            <div>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '2px' }}>
                {[1,2,3,4,5].map(s => (
                  <svg key={s} viewBox="0 0 20 20" fill="#F59E0B" width="12" height="12">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px' }}>Trusted by <strong style={{ color: 'rgba(255,255,255,0.7)' }}>5,000+ patients</strong></span>
            </div>
          </div>
        </div>

        {/* ══ RIGHT COLUMN ══ */}
        <div style={{
          flex: '1 1 44%', position: 'relative', minHeight: '580px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          ...fly(0.15),
        }} className="hero-right">

          {/* Central glowing disc */}
          <div style={{
            position: 'absolute', width: '340px', height: '340px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(230,126,34,0.15) 0%, rgba(230,126,34,0.05) 50%, transparent 70%)',
            filter: 'blur(30px)', zIndex: 0,
            transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
            transition: 'transform 0.4s ease',
          }} />

          {/* Rotating ring 1 */}
          <div className="hero-ring-1" style={{
            position: 'absolute', width: 'min(360px, 78vw)', height: 'min(360px, 78vw)', borderRadius: '50%',
            border: '1px solid rgba(230,126,34,0.12)', zIndex: 0,
            animation: 'spinRing 25s linear infinite',
          }}>
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%) translateY(-50%)', width: 8, height: 8, borderRadius: '50%', background: '#E67E22', boxShadow: '0 0 10px #E67E22' }} />
          </div>

          {/* Rotating ring 2 */}
          <div className="hero-ring-2" style={{
            position: 'absolute', width: 'min(480px, 92vw)', height: 'min(480px, 92vw)', borderRadius: '50%',
            border: '1px dashed rgba(255,255,255,0.05)', zIndex: 0,
            animation: 'spinRing 40s linear infinite reverse',
          }}>
            <div style={{ position: 'absolute', bottom: '5%', right: '5%', width: 6, height: 6, borderRadius: '50%', background: '#14B8A6', boxShadow: '0 0 8px #14B8A6' }} />
          </div>

          {/* ── MAIN HERO IMAGE — organic blob shape ── */}
          <div style={{
            position: 'relative', zIndex: 2,
            width: 'clamp(260px, 32vw, 390px)',
            height: 'clamp(340px, 44vw, 500px)',
            transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)`,
            transition: 'transform 0.3s ease',
          }}>
            {/* Gold border glow ring behind image */}
            <div style={{
              position: 'absolute', inset: '-6px',
              borderRadius: '54% 46% 62% 38% / 44% 52% 48% 56%',
              background: 'linear-gradient(135deg, rgba(230,126,34,0.5), rgba(243,156,18,0.3), rgba(20,184,166,0.2))',
              filter: 'blur(8px)', zIndex: 0,
            }} />
            {/* Image container */}
            <div style={{
              position: 'relative', zIndex: 1,
              width: '100%', height: '100%',
              borderRadius: '54% 46% 62% 38% / 44% 52% 48% 56%',
              overflow: 'hidden',
              border: '3px solid rgba(230,126,34,0.4)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.5), inset 0 0 40px rgba(230,126,34,0.08)',
            }}>
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=1000&fit=crop&crop=center&auto=format&q=80"
                alt="Tattva Dental Care"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={e => {
                  e.target.onerror = null;
                  // Inline SVG fallback — dental professional illustration
                  const raw = `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="500" viewBox="0 0 390 500"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0D1B3E"/><stop offset="100%" stop-color="#1a2d5a"/></linearGradient><linearGradient id="coat" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f0f4ff"/><stop offset="100%" stop-color="#dce4f5"/></linearGradient></defs><rect width="390" height="500" fill="url(#bg)"/><circle cx="195" cy="140" r="80" fill="#E67E22" opacity="0.15"/><circle cx="195" cy="130" r="58" fill="#1E3A5F"/><circle cx="195" cy="118" r="46" fill="#F5CBA7"/><ellipse cx="195" cy="108" rx="22" ry="26" fill="#F0A87E"/><rect x="130" y="200" width="130" height="180" rx="20" fill="url(#coat)"/><rect x="175" y="200" width="40" height="180" fill="#DCE4F5"/><circle cx="175" cy="240" r="6" fill="#E67E22"/><circle cx="215" cy="240" r="6" fill="#E67E22"/><text x="195" y="430" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#F39C12">Dr. Archana Bhat</text><text x="195" y="452" text-anchor="middle" font-family="Arial" font-size="12" fill="rgba(255,255,255,0.6)">BDS, MDS</text><circle cx="80" cy="80" r="50" fill="rgba(255,255,255,0.03)"/><circle cx="320" cy="380" r="70" fill="rgba(20,184,166,0.05)"/></svg>`;
                  e.target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(raw)}`;
                }}
              />
              {/* Warm gradient overlay at bottom */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%',
                background: 'linear-gradient(to top, rgba(3,6,13,0.7) 0%, transparent 100%)',
              }} />
              {/* Subtle gold shimmer overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, rgba(230,126,34,0.05) 0%, transparent 60%)',
              }} />
            </div>
          </div>

          {/* Card: Google */}
          <div className="hero-float-card hero-float-google" style={{
            position: 'absolute', top: '8%', left: '-5%', zIndex: 5,
            background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px',
            padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '10px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            ...fly(0.5), animation: mounted ? 'floatCard 5s ease-in-out 0.5s infinite' : 'none',
          }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg viewBox="0 0 48 48" width="20" height="20">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.3 9 3.4l6.7-6.7C35.8 2.4 30.2 0 24 0 14.7 0 6.8 5.4 2.9 13.3l7.8 6C12.4 13.4 17.8 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8C43.6 37.9 46.5 31.6 46.5 24.5z"/>
                <path fill="#FBBC05" d="M10.7 28.7A14.6 14.6 0 0 1 9.5 24c0-1.6.3-3.2.7-4.7l-7.8-6A23.6 23.6 0 0 0 0 24c0 3.8.9 7.4 2.5 10.6l8.2-5.9z"/>
                <path fill="#34A853" d="M24 48c6.2 0 11.5-2 15.3-5.5l-7.5-5.8c-2.1 1.4-4.7 2.2-7.8 2.2-6.2 0-11.6-3.9-13.4-9.3l-8.2 5.9C6.8 42.6 14.7 48 24 48z"/>
              </svg>
            </div>
            <div>
              <div style={{ display: 'flex', gap: '1px', marginBottom: '2px' }}>
                {[1,2,3,4,5].map(s => <svg key={s} viewBox="0 0 20 20" fill="#F59E0B" width="11" height="11"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
              </div>
              <div style={{ color: 'white', fontWeight: 800, fontSize: '13px' }}>5.0 · Google</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>Verified Reviews</div>
            </div>
          </div>

          {/* Card: Doctor */}
          <div className="hero-float-card hero-float-doctor" style={{
            position: 'absolute', bottom: '20%', left: '-8%', zIndex: 5,
            background: 'linear-gradient(135deg, #E67E22 0%, #F39C12 100%)',
            borderRadius: '20px', padding: '14px 20px',
            boxShadow: '0 20px 50px rgba(230,126,34,0.4)',
            ...fly(0.65), animation: mounted ? 'floatCard 6s ease-in-out 0.65s infinite reverse' : 'none',
          }}>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '10px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>Expert Doctor</div>
            <div style={{ color: 'white', fontWeight: 900, fontSize: '15px', lineHeight: 1.2 }}>Dr. Archana Bhat</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px', marginTop: '3px' }}>BDS, MDS · Dental Surgeon</div>
            <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff', display: 'inline-block', animation: 'liveDot 2s infinite' }} />
              <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '10px', fontWeight: 600 }}>Available Today</span>
            </div>
          </div>

          {/* Card: Pain-free */}
          <div className="hero-float-card hero-float-painless" style={{
            position: 'absolute', top: '35%', right: '-8%', zIndex: 5,
            background: 'rgba(20,184,166,0.1)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(20,184,166,0.3)', borderRadius: '20px',
            padding: '12px 18px', textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            ...fly(0.75), animation: mounted ? 'floatCard 4.5s ease-in-out 0.75s infinite' : 'none',
          }}>
            <div style={{ fontSize: '28px', marginBottom: '4px' }}>✨</div>
            <div style={{ color: '#5EEAD4', fontWeight: 800, fontSize: '12px' }}>100% Painless</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', marginTop: '2px' }}>Laser Techniques</div>
          </div>

          {/* Card: patients badge */}
          <div className="hero-float-card hero-float-patients" style={{
            position: 'absolute', bottom: '5%', right: '5%', zIndex: 5,
            background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)', borderRadius: '100px',
            padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            ...fly(0.85),
          }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 8px #22C55E', animation: 'liveDot 2s infinite 0.5s', flexShrink: 0 }} />
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', fontWeight: 600 }}>5,000+ Happy Patients</span>
          </div>

        </div>
      </div>

      {/* ── STATS BAR ── */}
      <div className="hero-stats" style={{
        position: 'relative', zIndex: 2,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)',
        padding: '20px 24px',
        ...fly(0.5),
      }}>
        <div className="hero-stats-inner" style={{ maxWidth: '1300px', margin: '0 auto', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
          <div className="hero-stats-grid" style={{ display: 'contents' }}>
            {STATS.map((s) => (
              <div key={s.label} style={{ textAlign: 'center', padding: '0 20px' }}>
                <div style={{ fontSize: 'clamp(1.5rem,3vw,2.2rem)', fontWeight: 900, background: 'linear-gradient(135deg,#F39C12,#E67E22)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', marginTop: '3px', fontWeight: 500, lineHeight: 1.3 }}>
                  {s.label}<br/><span style={{ color: 'rgba(255,255,255,0.3)' }}>{s.sub}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="hero-stats-loc" style={{ display: 'flex', alignItems: 'center', gap: '8px', borderLeft: '1px solid rgba(255,255,255,0.08)', paddingLeft: '28px' }}>
            <span style={{ fontSize: '16px' }}>📍</span>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '12px', fontWeight: 600 }}>Padmanabhanagar, Bangalore</div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px' }}>Mon – Sat: 10:30 AM – 9 PM (Sun Closed)</div>
            </div>
          </div>

          <a
            className="hero-stats-cta"
            href={`https://wa.me/917676104362?text=${encodeURIComponent("Hi, I'd like to book a free consultation at Tattva Dental Care")}`}
            target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'linear-gradient(135deg,#E67E22,#F39C12)', color: 'white',
              fontWeight: 700, fontSize: '12.5px', padding: '10px 22px', borderRadius: '100px',
              textDecoration: 'none', boxShadow: '0 4px 20px rgba(230,126,34,0.35)',
              transition: 'all 0.25s', whiteSpace: 'nowrap', alignSelf: 'center',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(230,126,34,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 20px rgba(230,126,34,0.35)'; }}
          >
            Free Consultation →
          </a>
        </div>
      </div>

      <style>{`
        @keyframes orbPulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
        @keyframes spinRing { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes floatCard { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes liveDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.6)} }
        @keyframes tickIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmerBtn { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
        @media (max-width: 900px) {
          .hero-main { flex-direction: column !important; padding: 64px 20px 40px !important; gap: 36px !important; }
          .hero-left { align-items: center !important; text-align: center !important; width: 100% !important; }
          .hero-ticker { justify-content: center !important; }
          .hero-desc { margin-left: auto !important; margin-right: auto !important; margin-bottom: 28px !important; text-align: justify !important; text-justify: inter-word; }
          .hero-ctas { justify-content: center !important; margin-bottom: 32px !important; }
          .hero-proof { justify-content: center !important; }
          .hero-right { min-height: 360px !important; width: 100% !important; display: flex !important; justify-content: center !important; }
          .hero-float-google { left: 2% !important; top: 4% !important; }
          .hero-float-doctor { left: 2% !important; bottom: 16% !important; }
          .hero-float-painless { right: 2% !important; top: 30% !important; }
          .hero-float-patients { right: 4% !important; bottom: 2% !important; }
        }
        @media (max-width: 768px) {
          .hero-stats { padding: 20px 16px !important; }
          .hero-stats-inner { flex-direction: column !important; align-items: center !important; text-align: center !important; gap: 18px !important; }
          .hero-stats-grid { display: grid !important; grid-template-columns: repeat(2, 1fr) !important; gap: 16px !important; width: 100% !important; max-width: 340px !important; }
          .hero-stats-grid > div { padding: 4px 8px !important; }
          .hero-stats-loc { border-left: none !important; padding-left: 0 !important; border-top: 1px solid rgba(255,255,255,0.08) !important; padding-top: 14px !important; width: 100% !important; justify-content: center !important; text-align: center !important; }
          .hero-stats-cta { align-self: center !important; justify-content: center !important; }
        }
        @media (max-width: 480px) {
          .hero-main { padding: 48px 16px 32px !important; gap: 28px !important; }
          .hero-right { min-height: 320px !important; }
          .hero-float-card { padding: 8px 12px !important; border-radius: 14px !important; transform: scale(0.88); }
          .hero-float-google { left: 0 !important; top: 2% !important; }
          .hero-float-doctor { left: 0 !important; bottom: 14% !important; }
          .hero-float-painless { right: 0 !important; top: 26% !important; }
          .hero-float-patients { right: 0 !important; bottom: 2% !important; }
        }
      `}</style>
    </section>
  );
}
