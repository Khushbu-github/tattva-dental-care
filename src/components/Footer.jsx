import Logo from './Logo';
import { CLINIC_INFO } from '../data/siteData';

const NAV = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Treatments', page: 'treatments' },
  { label: 'Gallery', page: 'gallery' },
  { label: 'Blog', page: 'blog' },
];

const SERVICES = ['Root Canal Treatment', 'Dental Implants', 'Teeth Whitening', 'Invisalign', 'Smile Designing', 'Pediatric Dentistry'];

const FB = () => <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>;
const IG = () => <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" /></svg>;
const YT = () => <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg>;

export default function Footer({ setActivePage }) {
  const go = (page) => { setActivePage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <footer style={{ background: 'linear-gradient(145deg,#07101f 0%,#0F172A 50%,#1a2540 100%)', color: 'white', paddingBottom: '80px' }}>
      {/* Top section — 3 columns */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 24px 48px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '48px' }}>

        {/* Brand column */}
        <div>
          <div style={{ marginBottom: '20px' }}><Logo size={80} /></div>
          <h3 style={{ color: 'white', fontWeight: 800, fontSize: '17px', margin: '0 0 6px' }}>Tattva Dental Care</h3>
          <p style={{ color: '#F39C12', fontSize: '12px', letterSpacing: '1.5px', marginBottom: '14px' }}>Your gentle dental experience</p>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', lineHeight: 1.75 }}>Advanced, compassionate dental care in Padmanabhanagar, Bangalore. Led by Dr. Archana Bhat (BDS, MDS).</p>
          {/* Social icons */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            {[{ Icon: FB, href: 'https://facebook.com', label: 'Facebook' },
            { Icon: IG, href: 'https://instagram.com', label: 'Instagram' },
            { Icon: YT, href: 'https://youtube.com', label: 'YouTube' }].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                style={{ width: '38px', height: '38px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg,#E67E22,#F39C12)'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = 'white'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
              ><Icon /></a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: 'white', fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Quick Links</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {NAV.map(({ label, page }) => (
              <button key={page} onClick={() => go(page)}
                style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', fontSize: '14px', padding: 0, display: 'flex', alignItems: 'center', gap: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#F39C12'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
              >
                <span style={{ color: '#E67E22', fontSize: '8px' }}>▶</span>{label}
              </button>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 style={{ color: 'white', fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Our Services</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {SERVICES.map(s => (
              <button key={s} onClick={() => go('treatments')}
                style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', fontSize: '14px', padding: 0, display: 'flex', alignItems: 'center', gap: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#F39C12'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
              >
                <span style={{ color: '#E67E22', fontSize: '8px' }}>▶</span>{s}
              </button>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: 'white', fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Contact Info</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { icon: '📍', text: '#521, 2nd Floor, 12th Main Road, Padmanabhanagar, Bangalore' },
              { icon: '📞', text: '+91-76761 04362', href: `tel:${CLINIC_INFO.phoneRaw}` },
              { icon: '✉️', text: CLINIC_INFO.email, href: `mailto:${CLINIC_INFO.email}` },
              { icon: '🕐', text: 'Mon – Sun: 10:30 AM – 09:00 PM' },
            ].map(d => (
              <div key={d.text} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '14px', flexShrink: 0 }}>{d.icon}</span>
                {d.href
                  ? <a href={d.href} style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', lineHeight: 1.6, textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#F39C12'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}>{d.text}</a>
                  : <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', lineHeight: 1.6 }}>{d.text}</span>}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom copyright */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '20px 24px 0', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px', margin: 0 }}>© {CLINIC_INFO.copyrightYear} Tattva Dental Care. DigitalOrbit 7483662048. All rights reserved.</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px', margin: 0 }}>Designed by <span style={{ color: '#E67E22', fontWeight: 600 }}>{CLINIC_INFO.designer}</span></p>
      </div>
    </footer>
  );
}
