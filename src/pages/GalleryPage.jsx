import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/siteData';

const FILTERED_ITEMS = GALLERY_ITEMS.filter(g => g.category !== 'Clinic Interior');

function PageBanner({ title, breadcrumb }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg,#0F172A,#1E293B)',
      padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position:'absolute', top:'-60px', right:'-60px', width:'300px', height:'300px', borderRadius:'50%', background:'radial-gradient(circle,rgba(230,126,34,0.1) 0%,transparent 65%)', pointerEvents:'none' }} />
      <p style={{ color:'#E67E22', fontSize:'12px', fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', marginBottom:'10px' }}>{breadcrumb}</p>
      <h1 style={{ color:'white', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:900, margin:0 }}>{title}</h1>
      <div style={{ width:'56px', height:'3px', background:'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius:'99px', margin:'18px auto 0' }} />
    </div>
  );
}

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState(null);

  const items = FILTERED_ITEMS;

  return (
    <>
      <PageBanner title="Our Gallery" breadcrumb="Home › Gallery" />
      <section className="gallery-section" style={{ background: '#F8FAFC', padding: '72px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Grid */}
          <div className="gallery-grid">
            {items.map((item, idx) => (
              <div key={idx}
                style={{ borderRadius:'16px', overflow:'hidden', position:'relative', cursor:'pointer', background:'#1E293B', boxShadow:'0 2px 16px rgba(15,23,42,0.1)', transition:'transform 0.3s ease, box-shadow 0.3s ease' }}
                onClick={() => setLightbox(item)}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.boxShadow='0 16px 40px rgba(15,23,42,0.18)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 2px 16px rgba(15,23,42,0.1)'; }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{ width:'100%', height:'280px', objectFit:'cover', display:'block', transition:'transform 0.5s ease' }}
                  onError={e => { e.target.onerror=null; e.target.src=`https://placehold.co/400x200/1E293B/E67E22?text=${encodeURIComponent(item.category)}`; }}
                  onMouseEnter={e => { e.target.style.transform='scale(1.07)'; }}
                  onMouseLeave={e => { e.target.style.transform='scale(1)'; }}
                />
                {/* Hover overlay */}
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(15,23,42,0.85) 0%,transparent 55%)', opacity:0, transition:'opacity 0.3s ease', display:'flex', alignItems:'flex-end', padding:'16px' }}
                  onMouseEnter={e => { e.currentTarget.style.opacity='1'; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity='0'; }}
                >
                  <div>
                    <p style={{ color:'#F39C12', fontSize:'10px', fontWeight:700, textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'4px' }}>{item.category}</p>
                    <p style={{ color:'white', fontSize:'13px', fontWeight:700, lineHeight:1.3 }}>{item.title}</p>
                  </div>
                </div>
                {/* Category badge */}
                <div style={{ position:'absolute', top:'10px', left:'10px', background:'rgba(230,126,34,0.9)', borderRadius:'20px', padding:'3px 10px', fontSize:'10px', fontWeight:700, color:'white', backdropFilter:'blur(4px)' }}>
                  {item.category}
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .gallery-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
          }
          @media (max-width: 900px) {
            .gallery-grid { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 600px) {
            .gallery-section { padding: 56px 16px !important; }
            .gallery-grid { grid-template-columns: 1fr; justify-items: center; }
            .gallery-grid > * { width: 100%; max-width: 400px; }
          }
        `}</style>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          style={{ position:'fixed', inset:0, background:'rgba(7,16,31,0.92)', backdropFilter:'blur(10px)', zIndex:9999, display:'flex', alignItems:'center', justifyContent:'center', padding:'24px', animation:'fadeIn 0.2s ease' }}
          onClick={() => setLightbox(null)}
        >
          <div style={{ maxWidth:'800px', width:'100%', animation:'scaleIn 0.3s ease' }} onClick={e => e.stopPropagation()}>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              style={{ width:'100%', borderRadius:'20px', boxShadow:'0 32px 80px rgba(0,0,0,0.6)', display:'block', maxHeight:'75vh', objectFit:'cover' }}
              onError={e => { e.target.src=`https://placehold.co/800x500/1E293B/E67E22?text=${encodeURIComponent(lightbox.title)}`; }}
            />
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:'16px' }}>
              <div>
                <p style={{ color:'#F39C12', fontSize:'11px', fontWeight:700, textTransform:'uppercase', letterSpacing:'1.5px' }}>{lightbox.category}</p>
                <p style={{ color:'white', fontSize:'16px', fontWeight:700, marginTop:'4px' }}>{lightbox.title}</p>
              </div>
              <button onClick={() => setLightbox(null)}
                style={{ width:'40px', height:'40px', borderRadius:'50%', background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
