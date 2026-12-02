import { useState, useEffect } from 'react';
import { CLINIC_INFO } from '../data/siteData';

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const fn = () => setShowMobileBar(window.scrollY > 300);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const waLink = `https://wa.me/${CLINIC_INFO.phoneRaw}?text=${encodeURIComponent("Hi, I'd like to book an appointment at Tattva Dental Care")}`;

  return (
    <>
      {/* WhatsApp FAB */}
      <div className="wa-fab-wrap" style={{ position: 'fixed', bottom: '90px', right: '24px', zIndex: 8000 }}>
        {showTooltip && (
          <div style={{
            position: 'absolute', right: '62px', top: '50%', transform: 'translateY(-50%)',
            background: '#1E293B', color: 'white', fontSize: '12px', fontWeight: 600,
            padding: '7px 14px', borderRadius: '8px', whiteSpace: 'nowrap',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          }}>
            Chat on WhatsApp
            <span style={{ position: 'absolute', right: '-6px', top: '50%', transform: 'translateY(-50%)', width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: '6px solid #1E293B' }} />
          </div>
        )}
        <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          style={{
            width: '56px', height: '56px', borderRadius: '50%', background: '#25D366',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(37,211,102,0.5)',
            animation: 'pulse-ring 2.5s ease-in-out infinite',
            transition: 'transform 0.2s ease',
          }}
          onFocus={e => e.currentTarget.style.transform='scale(1.1)'}
          onBlur={e => e.currentTarget.style.transform='scale(1)'}
        >
          <svg viewBox="0 0 24 24" fill="white" width="28" height="28">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.991.579 3.847 1.574 5.41L2 22l4.698-1.549A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
          </svg>
        </a>
      </div>

      {/* Mobile sticky book bar — appears on scroll */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 7999,
        background: 'white', borderTop: '1px solid #E2E8F0',
        padding: '10px 16px', display: 'flex', gap: '10px', alignItems: 'center',
        boxShadow: '0 -4px 24px rgba(15,23,42,0.1)',
        transform: showMobileBar ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
      }} className="mobile-sticky-bar">
        <a href={`tel:${CLINIC_INFO.phoneRaw}`}
          style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', border: '2px solid #E67E22', borderRadius: '50px', padding: '11px 10px', color: '#E67E22', fontWeight: 700, fontSize: '13px', textDecoration: 'none', transition: 'all 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.background='#E67E22'; e.currentTarget.style.color='white'; }}
          onMouseLeave={e => { e.currentTarget.style.background='none'; e.currentTarget.style.color='#E67E22'; }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
          Call Us
        </a>
        <a href={waLink} target="_blank" rel="noopener noreferrer"
          style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px', background: 'linear-gradient(135deg,#E67E22,#F39C12)', borderRadius: '50px', padding: '11px 10px', color: 'white', fontWeight: 700, fontSize: '13px', textDecoration: 'none', boxShadow: '0 4px 14px rgba(230,126,34,0.4)' }}
        >
          <svg viewBox="0 0 24 24" fill="white" width="15" height="15"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6" stroke="white" strokeWidth="2"/><line x1="8" y1="2" x2="8" y2="6" stroke="white" strokeWidth="2"/><line x1="3" y1="10" x2="21" y2="10" stroke="white" strokeWidth="2"/></svg>
          Book Appointment
        </a>
      </div>

      <style>{`
        @media (min-width: 768px) { .mobile-sticky-bar { display: none !important; } }
        @media (max-width: 767px) { .wa-fab-wrap { bottom: 78px !important; right: 16px !important; } }
      `}</style>
    </>
  );
}
