import { useState, useEffect, useRef } from 'react';
import { TREATMENTS, CLINIC_INFO } from '../data/siteData';

const CATEGORIES = ['All', 'Cosmetic', 'Restorative', 'Orthodontics', 'Pediatric', 'Surgery'];
const CAT_MAP = {
  'teeth-whitening': 'Cosmetic', 'smile-designing': 'Cosmetic',
  'root-canal': 'Restorative', 'crowns-bridges': 'Restorative',
  'tooth-coloured-fillings': 'Restorative', 'full-mouth-rehab': 'Restorative',
  'scaling-polishing': 'Restorative', 'laser-gum-therapy': 'Restorative',
  'dental-implants': 'Restorative',
  'invisalign': 'Orthodontics', 'teeth-orthodontics': 'Orthodontics',
  'pediatric-dentistry': 'Pediatric',
  'wisdom-teeth-removal': 'Surgery',
};

function TreatmentCard({ t, onClick, index }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Trigger fade-in
    const timer = setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 60 + index * 60); // stagger without blocking image load
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div ref={ref}
      style={{
        opacity: 0, transform: 'translateY(24px)',
        transition: `opacity 0.55s ease, transform 0.55s ease`,
        borderRadius: '16px', overflow: 'hidden', background: '#1E293B',
        border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer',
      }}
      onClick={() => onClick(t)}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(230,126,34,0.35)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Image */}
      <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
        <img src={t.image} alt={t.title} loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onError={e => { e.target.onerror = null; e.target.src = `https://placehold.co/400x200/1E293B/E67E22?text=${encodeURIComponent(t.title)}`; }}
          onMouseEnter={e => { e.target.style.transform = 'scale(1.08)'; }}
          onMouseLeave={e => { e.target.style.transform = 'scale(1)'; }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(30,41,59,0.75), transparent 60%)' }} />
        <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(230,126,34,0.9)', borderRadius: '20px', padding: '3px 10px', fontSize: '10px', fontWeight: 700, color: 'white', letterSpacing: '0.5px' }}>
          {CAT_MAP[t.id] || 'General'}
        </div>
      </div>
      {/* Title bar */}
      <div style={{ background: 'linear-gradient(135deg,#E67E22,#F39C12)', padding: '12px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ color: 'white', fontWeight: 700, fontSize: '14px', margin: 0 }}>{t.title}</h3>
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" width="15" height="15"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </div>
      {/* Description */}
      <div className="treatment-card-body" style={{ padding: '16px 18px 20px' }}>
        <p className="treatment-desc" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', lineHeight: 1.7, margin: 0,
          display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {t.description}
        </p>
        <p style={{ color: '#F39C12', fontSize: '12px', fontWeight: 600, marginTop: '12px', letterSpacing: '0.3px' }}>Click to learn more →</p>
      </div>
    </div>
  );
}

export default function Treatments({ showAll = false }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expanded, setExpanded] = useState(showAll);
  const [modal, setModal] = useState(null);

  const filtered = activeFilter === 'All' ? TREATMENTS : TREATMENTS.filter(t => CAT_MAP[t.id] === activeFilter);
  const visible = (showAll || expanded) ? filtered : filtered.slice(0, 6);

  const handleFilter = (cat) => {
    setActiveFilter(cat);
    if (!showAll) setExpanded(false);
  };

  return (
    <section id="treatments" className="bg-navy-pattern treatments-section" style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>OUR SERVICES</p>
          <h2 style={{ color: 'white', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, marginBottom: '12px' }}>Top Treatments We Offer</h2>
          <div style={{ width: '56px', height: '3px', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', margin: '0 auto' }} />
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '36px' }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => handleFilter(cat)}
              style={{
                padding: '8px 20px', borderRadius: '50px', fontSize: '13px', fontWeight: 600,
                cursor: 'pointer', border: 'none',
                background: activeFilter === cat ? 'linear-gradient(135deg,#E67E22,#F39C12)' : 'rgba(255,255,255,0.08)',
                color: activeFilter === cat ? 'white' : 'rgba(255,255,255,0.65)',
                boxShadow: activeFilter === cat ? '0 4px 14px rgba(230,126,34,0.4)' : 'none',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { if (activeFilter !== cat) e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; }}
              onMouseLeave={e => { if (activeFilter !== cat) e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
            >{cat}</button>
          ))}
        </div>

        {/* Results count */}
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', textAlign: 'center', marginBottom: '28px' }}>
          Showing {visible.length} of {filtered.length} treatment{filtered.length !== 1 ? 's' : ''}
          {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
        </p>

        {/* Grid */}
        {visible.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 0', color: 'rgba(255,255,255,0.4)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🦷</div>
            <p style={{ fontSize: '16px' }}>No treatments in this category yet.</p>
          </div>
        ) : (
          <div className="treatments-grid">
            {visible.map((t, i) => (
              <TreatmentCard key={t.id} t={t} onClick={setModal} index={i} />
            ))}
          </div>
        )}

        {/* View More / Less — only on homepage (showAll=false) */}
        {!showAll && filtered.length > 6 && (
          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button
              onClick={() => {
                if (expanded) {
                  setExpanded(false);
                  const el = document.getElementById('treatments');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setExpanded(true);
                }
              }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'linear-gradient(135deg,#E67E22,#F39C12)', color: 'white',
                fontWeight: 700, fontSize: '14px', letterSpacing: '0.5px',
                padding: '14px 32px', borderRadius: '50px', border: 'none', cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(230,126,34,0.4)', transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(230,126,34,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 16px rgba(230,126,34,0.4)'; }}
            >
              {expanded ? '← Show Less' : `View All ${filtered.length} Treatments →`}
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(8px)', zIndex: 9000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', animation: 'fadeIn 0.2s ease' }}
          onClick={() => setModal(null)}
        >
          <div
            style={{ background: 'white', borderRadius: '24px', maxWidth: '680px', width: '100%', maxHeight: '90vh', overflowY: 'auto', animation: 'scaleIn 0.3s ease' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal image */}
            <div style={{ height: '240px', overflow: 'hidden', borderRadius: '24px 24px 0 0', position: 'relative' }}>
              <img src={modal.image} alt={modal.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => { e.target.src = `https://placehold.co/680x240/1E293B/E67E22?text=${encodeURIComponent(modal.title)}`; }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.5), transparent)' }} />
              <button onClick={() => setModal(null)}
                style={{ position: 'absolute', top: '14px', right: '14px', width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(0,0,0,0.5)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            {/* Modal content */}
            <div className="treatment-modal-body" style={{ padding: '28px 32px 32px' }}>
              <span style={{ background: 'linear-gradient(135deg,#E67E22,#F39C12)', color: 'white', borderRadius: '20px', padding: '4px 14px', fontSize: '11px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
                {CAT_MAP[modal.id] || 'General'}
              </span>
              <h3 style={{ color: '#0F172A', fontSize: 'clamp(1.3rem,3vw,1.7rem)', fontWeight: 800, margin: '14px 0 10px' }}>{modal.title}</h3>
              <p className="treatment-modal-desc" style={{ color: '#475569', lineHeight: 1.8, fontSize: '15px', marginBottom: '28px' }}>{modal.description}</p>
              <div className="treatment-modal-actions" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href={`https://wa.me/${CLINIC_INFO.phoneRaw}?text=${encodeURIComponent(`Hi, I'd like to book ${modal.title} at Tattva Dental Care`)}`}
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg,#E67E22,#F39C12)', color: 'white', fontWeight: 700, fontSize: '14px', padding: '13px 24px', borderRadius: '50px', textDecoration: 'none', boxShadow: '0 4px 16px rgba(230,126,34,0.4)' }}
                >
                  <svg viewBox="0 0 24 24" fill="white" width="17" height="17"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.991.579 3.847 1.574 5.41L2 22l4.698-1.549A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
                  Book This Treatment
                </a>
                <button onClick={() => setModal(null)}
                  style={{ padding: '13px 22px', borderRadius: '50px', border: '1.5px solid #E2E8F0', background: 'none', color: '#64748b', fontWeight: 600, fontSize: '14px', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#E67E22'; e.currentTarget.style.color = '#E67E22'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#64748b'; }}
                >Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>{`
        .treatments-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 960px) {
          .treatments-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .treatments-section { padding: 56px 16px !important; }
          .treatments-grid { grid-template-columns: 1fr; justify-items: center; }
          .treatments-grid > * { width: 100%; max-width: 400px; }
          .treatment-card-body { text-align: left !important; }
          .treatment-desc { text-align: justify !important; text-justify: inter-word; }
          .treatment-modal-body { padding: 24px 20px !important; text-align: center !important; }
          .treatment-modal-desc { text-align: justify !important; text-justify: inter-word; }
          .treatment-modal-actions { justify-content: center !important; }
        }
      `}</style>
    </section>
  );
}
