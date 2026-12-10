import { useEffect, useRef } from 'react';

const RupeeIcon  = () => <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
const ShieldIcon = () => <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const MedalIcon  = () => <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>;
const EquipIcon  = () => <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="18" x2="12" y2="21"/><line x1="2" y1="11" x2="22" y2="11"/></svg>;
const ClockIcon  = () => <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const PersonIcon = () => <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;

const WHY = [
  { id:'zero-finance',          Icon:RupeeIcon,  title:'Zero Finance',         text:'We offer easy ways to pay with 0% finance' },
  { id:'pain-free',             Icon:ShieldIcon, title:'Pain Free Treatment',  text:'Pain-Free Dentistry for nervous patients' },
  { id:'specialists',           Icon:MedalIcon,  title:'Trained Specialists',  text:'A highly-skilled team backed by state-of-the-art technology' },
  { id:'advanced-equipment',    Icon:EquipIcon,  title:'Advanced Equipment',   text:'State-of-the-art tools for precise and efficient treatments' },
  { id:'flexible-appointments', Icon:ClockIcon,  title:'Flexible Appointments',text:'Convenient scheduling options including evenings & Saturdays (Sun Holiday)' },
  { id:'personalized-care',     Icon:PersonIcon, title:'Personalized Care',    text:'Tailored dental solutions based on individual patient needs' },
];

function Card({ id, Icon, title, text, delay }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="reveal"
      style={{ transitionDelay: delay, background: 'white', borderRadius: '20px', padding: '28px 24px', textAlign: 'center', boxShadow: '0 2px 20px rgba(15,23,42,0.06)', border: '1px solid rgba(15,23,42,0.05)', transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease', cursor: 'default' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 48px rgba(15,23,42,0.12)'; e.currentTarget.style.borderColor = 'rgba(230,126,34,0.25)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 20px rgba(15,23,42,0.06)'; e.currentTarget.style.borderColor = 'rgba(15,23,42,0.05)'; }}
    >
      <div style={{ width: '72px', height: '72px', borderRadius: '18px', background: 'linear-gradient(135deg,#E67E22,#F39C12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 8px 24px rgba(230,126,34,0.35)', transition: 'transform 0.3s ease' }}>
        <Icon />
      </div>
      <h3 style={{ color: '#0F172A', fontWeight: 800, fontSize: '17px', marginBottom: '10px' }}>{title}</h3>
      <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.65 }}>{text}</p>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="why-section" style={{ background: '#F8FAFC', padding: '72px 24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="reveal text-center" style={{ marginBottom: '44px' }}>
          <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>REASONS TO CHOOSE US</p>
          <h2 style={{ color: '#0F172A', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, marginBottom: '12px' }}>Why Choose Tattva Dental?</h2>
          <div style={{ width: '56px', height: '3px', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', margin: '0 auto' }} />
        </div>
        <div className="why-grid">
          {WHY.map((w, i) => <Card key={w.id} {...w} delay={`${i * 0.08}s`} />)}
        </div>
      </div>
      <style>{`
        .why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 900px) { .why-grid { grid-template-columns: repeat(2, 1fr); justify-items: center; } }
        @media (max-width: 640px) {
          .why-section { padding: 56px 16px !important; }
          .why-grid { grid-template-columns: 1fr; justify-items: center; }
          .why-grid > * { width: 100%; max-width: 380px; }
        }
      `}</style>
    </section>
  );
}
