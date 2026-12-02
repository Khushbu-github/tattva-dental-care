import { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/siteData';

const NAV = [
  { id:'home',label:'Home' },
  { id:'about',label:'About' },
  { id:'treatments',label:'Treatments' },
  { id:'gallery',label:'Gallery' },
  { id:'blog',label:'Blog' },
];

export default function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => {
    setActivePage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        style={{
          position:'sticky', top:0, zIndex:1000,
          transition:'all 0.3s ease',
          boxShadow: scrolled ? '0 2px 24px rgba(15,23,42,0.10)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(15,23,42,0.08)' : '1px solid transparent',
        }}
        className="nav-glass"
      >
        <div className="nav-inner" style={{ maxWidth:'1200px', margin:'0 auto', padding:'0 24px', display:'flex', alignItems:'center', justifyContent:'space-between', height: scrolled ? '64px' : '76px', transition:'height 0.3s ease' }}>
          
          {/* Logo */}
          <button onClick={() => go('home')} style={{ display:'flex', alignItems:'center', gap:'10px', background:'none', border:'none', cursor:'pointer', minWidth:0 }}>
            <div className="nav-logo-wrap" style={{ transition:'transform 0.3s ease', transform: scrolled ? 'scale(0.9)' : 'scale(1)', flexShrink:0 }}>
              <Logo size={scrolled ? 52 : 60} />
            </div>
            <div style={{ textAlign:'left', display:'none', minWidth:0 }} className="sm-show">
              <div className="nav-brand-title" style={{ fontSize:'13px', fontWeight:900, color:'#E67E22', textTransform:'uppercase', letterSpacing:'2.5px', lineHeight:1.1 }}>Tattva Dental Care</div>
              <div style={{ display:'flex', alignItems:'center', gap:'4px', marginTop:'3px' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" width="10" height="10" style={{ flexShrink:0 }}><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
                <div className="nav-brand-sub" style={{ fontSize:'10.5px', color:'#94a3b8', fontWeight:500, letterSpacing:'0.3px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>Padmanabhanagar, Bangalore</div>
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <nav style={{ display:'flex', alignItems:'center', gap:'4px' }} className="desktop-nav">
            {NAV.map(item => (
              <button key={item.id} onClick={() => go(item.id)}
                style={{
                  position:'relative', padding:'8px 14px', fontSize:'13px', fontWeight:600,
                  color: activePage === item.id ? '#E67E22' : '#334155',
                  background:'none', border:'none', cursor:'pointer',
                  transition:'color 0.2s ease',
                }}
                onMouseEnter={e => { if (activePage !== item.id) e.currentTarget.style.color = '#E67E22'; }}
                onMouseLeave={e => { if (activePage !== item.id) e.currentTarget.style.color = '#334155'; }}
              >
                {item.label}
                {activePage === item.id && (
                  <span style={{ position:'absolute', bottom:0, left:'14px', right:'14px', height:'2px', background:'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius:'2px' }} />
                )}
              </button>
            ))}
            <a href={`https://wa.me/${CLINIC_INFO.phoneRaw}?text=${encodeURIComponent("Hi, I'd like to book an appointment at Tattva Dental Care")}`}
              target="_blank" rel="noopener noreferrer"
              style={{ marginLeft:'8px', padding:'10px 20px', fontSize:'13px', fontWeight:700, color:'white', background:'linear-gradient(135deg,#E67E22,#F39C12)', border:'none', borderRadius:'50px', cursor:'pointer', boxShadow:'0 4px 14px rgba(230,126,34,0.35)', transition:'all 0.2s ease', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:'6px' }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-1px)'; e.currentTarget.style.boxShadow='0 6px 20px rgba(230,126,34,0.45)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 14px rgba(230,126,34,0.35)'; }}
            >
              <svg viewBox="0 0 24 24" fill="white" width="14" height="14"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.991.579 3.847 1.574 5.41L2 22l4.698-1.549A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
              Book Your Appointment
            </a>
          </nav>

          {/* Mobile hamburger */}
          <div style={{ display:'flex', alignItems:'center', gap:'8px' }} className="mobile-nav">
            <a href={`tel:${CLINIC_INFO.phoneRaw}`} style={{ color:'#E67E22', display:'flex', padding:'8px' }}>
              <Phone size={20} />
            </a>
            <button onClick={() => setMobileOpen(v => !v)} style={{ background:'none', border:'none', cursor:'pointer', color:'#0F172A', padding:'8px' }}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      {mobileOpen && (
        <div style={{ position:'fixed', inset:0, zIndex:999, background:'rgba(15,23,42,0.97)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'8px', animation:'fadeIn 0.2s ease' }}>
          <button onClick={() => setMobileOpen(false)} style={{ position:'absolute', top:'24px', right:'24px', background:'none', border:'none', color:'white', cursor:'pointer' }}>
            <X size={28} />
          </button>
          {NAV.map((item, i) => (
            <button key={item.id} onClick={() => go(item.id)}
              style={{
                background:'none', border:'none', fontSize:'28px', fontWeight:700, color: activePage === item.id ? '#E67E22' : 'white',
                cursor:'pointer', padding:'10px 20px', animation:`fadeUp 0.4s ease ${i * 0.07}s both`,
              }}
            >
              {item.label}
            </button>
          ))}
          <a href={`https://wa.me/${CLINIC_INFO.phoneRaw}?text=${encodeURIComponent("Hi, I'd like to book an appointment at Tattva Dental Care")}`}
            target="_blank" rel="noopener noreferrer"
            style={{ marginTop:'16px', padding:'14px 36px', fontSize:'16px', fontWeight:700, color:'white', background:'linear-gradient(135deg,#E67E22,#F39C12)', border:'none', borderRadius:'50px', cursor:'pointer', animation:'fadeUp 0.4s ease 0.42s both', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:'8px' }}
          >
            <svg viewBox="0 0 24 24" fill="white" width="17" height="17"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.991.579 3.847 1.574 5.41L2 22l4.698-1.549A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
            Book Your Appointment
          </a>
        </div>
      )}

      <style>{`
        .sm-show { display: block !important; }
        @media (max-width: 1023px) { .desktop-nav { display: none !important; } .mobile-nav { display: flex !important; } }
        @media (min-width: 1024px) { .desktop-nav { display: flex !important; } .mobile-nav { display: none !important; } }
        @media (max-width: 480px) {
          .nav-inner { padding: 0 14px !important; }
          .nav-logo-wrap { transform: scale(0.82) !important; transform-origin: left center; }
          .nav-brand-title { font-size: 11px !important; letter-spacing: 1.4px !important; }
          .nav-brand-sub { font-size: 9.5px !important; }
        }
      `}</style>
    </>
  );
}
