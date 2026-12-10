import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { BLOG_POSTS, CLINIC_INFO } from '../data/siteData';

const TAGS = ['Orthodontics', 'Restoration', 'Family Care', 'Implants', 'Invisalign', 'Root Canal', 'Pediatric', 'Laser'];
const TAG_COLORS = ['#E67E22','#14B8A6','#8B5CF6','#E67E22','#14B8A6','#EF4444','#F59E0B','#8B5CF6'];

function BlogCard({ post, index, onReadMore }) {
  const imgSrc = post.image;
  const tag = post.category || TAGS[index % TAGS.length];

  return (
    <article
      className="blog-card"
      style={{
        background: 'white', borderRadius: '20px', overflow: 'hidden',
        boxShadow: '0 2px 20px rgba(15,23,42,0.07)', border: '1px solid rgba(15,23,42,0.05)',
        cursor: 'pointer', transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        display: 'flex', flexDirection: 'column',
        touchAction: 'manipulation',
      }}
      onClick={() => onReadMore(post, index)}
    >
      {/* Image */}
      <div style={{ height: '200px', overflow: 'hidden', position: 'relative', background: '#1E293B', flexShrink: 0 }}>
        <img
          src={imgSrc}
          alt={post.title}
          loading="lazy"
          className="blog-card-img"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }}
          onError={e => { e.target.onerror = null; e.target.style.display = 'none'; }}
        />
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.4) 0%, transparent 60%)', pointerEvents: 'none' }} />
        {/* Tag */}
        <span style={{
          position: 'absolute', top: '12px', left: '12px',
          background: TAG_COLORS[index % TAG_COLORS.length],
          color: 'white', fontSize: '10px', fontWeight: 700,
          padding: '3px 10px', borderRadius: '20px', letterSpacing: '0.5px', textTransform: 'uppercase',
          pointerEvents: 'none',
        }}>{tag}</span>
        {post.readTime && (
          <span style={{
            position: 'absolute', bottom: '10px', right: '12px',
            background: 'rgba(15,23,42,0.72)', backdropFilter: 'blur(4px)',
            color: 'rgba(255,255,255,0.9)', fontSize: '10px', fontWeight: 600,
            padding: '3px 9px', borderRadius: '20px',
            pointerEvents: 'none',
          }}>{post.readTime}</span>
        )}
      </div>

      {/* Content */}
      <div className="blog-card-body" style={{ padding: '20px 22px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{
          color: '#0F172A', fontWeight: 700, fontSize: '15px', lineHeight: 1.45,
          marginBottom: '10px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{post.title}</h3>
        <p className="blog-desc" style={{
          color: '#64748b', fontSize: '13px', lineHeight: 1.7, flex: 1,
          display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          marginBottom: '16px',
        }}>{post.excerpt}</p>
        <div className="blog-read-more" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onReadMore(post, index); }}
            style={{
              background: 'rgba(230,126,34,0.1)',
              border: '1px solid rgba(230,126,34,0.25)',
              borderRadius: '50px',
              padding: '8px 16px',
              cursor: 'pointer',
              color: '#E67E22', fontSize: '13px', fontWeight: 700,
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              touchAction: 'manipulation',
            }}
          >
            Read More
            <svg viewBox="0 0 24 24" fill="none" stroke="#E67E22" strokeWidth="2.5" width="13" height="13"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Blog({ showAll = false }) {
  const [expanded, setExpanded] = useState(showAll);
  const [selected, setSelected] = useState(null);
  const posts = expanded ? BLOG_POSTS : BLOG_POSTS.slice(0, 6);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const openArticle = (post, index) => {
    setSelected({
      ...post,
      tag: post.category || TAGS[index % TAGS.length],
      tagColor: TAG_COLORS[index % TAG_COLORS.length],
    });
  };

  const modal = selected ? createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={selected.title}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(15,23,42,0.82)',
        backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
        zIndex: 99999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '16px', animation: 'fadeIn 0.2s ease',
      }}
      onClick={() => setSelected(null)}
    >
      <div
        style={{
          background: 'white', borderRadius: '24px',
          maxWidth: '720px', width: '100%', maxHeight: '90vh',
          overflowY: 'auto', WebkitOverflowScrolling: 'touch',
          animation: 'scaleIn 0.25s ease',
          boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Hero Image */}
        <div style={{ height: '220px', overflow: 'hidden', borderRadius: '24px 24px 0 0', position: 'relative', background: '#1E293B' }}>
          <img
            src={selected.image}
            alt={selected.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.65), transparent 60%)', pointerEvents: 'none' }} />
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close article"
            style={{ position: 'absolute', top: '14px', right: '14px', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(15,23,42,0.75)', border: '1px solid rgba(255,255,255,0.25)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', touchAction: 'manipulation' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" width="16" height="16"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <span style={{
            position: 'absolute', bottom: '16px', left: '24px',
            background: selected.tagColor || '#E67E22', color: 'white',
            borderRadius: '20px', padding: '4px 14px', fontSize: '11px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase',
          }}>
            {selected.tag}
          </span>
        </div>

        {/* Modal Article Content */}
        <div className="blog-modal-body" style={{ padding: '28px 32px 32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '10px', fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
            <span>By {selected.author || CLINIC_INFO.doctor}</span>
            {selected.readTime && <span>• {selected.readTime}</span>}
          </div>

          <h3 style={{ color: '#0F172A', fontSize: 'clamp(1.25rem,3vw,1.7rem)', fontWeight: 800, lineHeight: 1.3, margin: '0 0 18px' }}>
            {selected.title}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '22px' }}>
            {(selected.content || [selected.excerpt]).map((para, idx) => (
              <p key={idx} className="blog-modal-para" style={{ color: '#475569', lineHeight: 1.8, fontSize: '15px', margin: 0 }}>{para}</p>
            ))}
          </div>

          {selected.highlights && selected.highlights.length > 0 && (
            <div style={{ background: '#FFF8EE', border: '1px solid rgba(230,126,34,0.2)', borderRadius: '16px', padding: '18px 20px', marginBottom: '26px', textAlign: 'left' }}>
              <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', margin: '0 0 10px' }}>
                Key Takeaways
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selected.highlights.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <span style={{ color: '#E67E22', fontWeight: 800, lineHeight: 1.4 }}>✓</span>
                    <span style={{ color: '#334155', fontSize: '14px', lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="blog-modal-actions" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href={`https://wa.me/${CLINIC_INFO.phoneRaw}?text=${encodeURIComponent(`Hi, I read your article "${selected.title}" and would like to book a consultation at Tattva Dental Care.`)}`}
              target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg,#E67E22,#F39C12)', color: 'white', fontWeight: 700, fontSize: '14px', padding: '13px 24px', borderRadius: '50px', textDecoration: 'none', boxShadow: '0 4px 16px rgba(230,126,34,0.4)' }}
            >
              Book Consultation
            </a>
            <button
              type="button"
              onClick={() => setSelected(null)}
              style={{ padding: '13px 22px', borderRadius: '50px', border: '1.5px solid #E2E8F0', background: 'none', color: '#64748b', fontWeight: 600, fontSize: '14px', cursor: 'pointer', touchAction: 'manipulation' }}
            >
              Close Article
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <section id="blog" className="blog-section" style={{ background: '#F8FAFC', padding: '96px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>LATEST NEWS</p>
          <h2 style={{ color: '#0F172A', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, marginBottom: '8px' }}>From Our Blog</h2>
          <p style={{ color: '#64748b', fontSize: '15px', marginBottom: '14px' }}>Tips, news & insights on dental health — tap any article to read</p>
          <div style={{ width: '56px', height: '3px', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', margin: '0 auto' }} />
        </div>

        {/* Grid */}
        <div className="blog-grid" style={{ marginBottom: '40px' }}>
          {posts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} onReadMore={openArticle} />
          ))}
        </div>

        {/* View More / Less */}
        {!showAll && BLOG_POSTS.length > 6 && (
          <div style={{ textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => setExpanded(v => !v)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '13px 32px', borderRadius: '50px',
                border: '2px solid #E67E22', background: 'none',
                color: '#E67E22', fontWeight: 700, fontSize: '14px',
                cursor: 'pointer', transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#E67E22'; e.currentTarget.style.color = 'white'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(230,126,34,0.35)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#E67E22'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'none'; }}
            >
              {expanded ? '← Show Less' : `View All ${BLOG_POSTS.length} Posts →`}
            </button>
          </div>
        )}
      </div>

      {modal}

      <style>{`
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (hover: hover) {
          .blog-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 20px 48px rgba(15,23,42,0.13) !important;
          }
          .blog-card:hover .blog-card-img {
            transform: scale(1.07);
          }
        }
        @media (max-width: 960px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .blog-section { padding: 56px 16px !important; }
          .blog-grid { grid-template-columns: 1fr; justify-items: center; }
          .blog-grid > * { width: 100%; max-width: 400px; }
          .blog-card-body { text-align: left !important; align-items: stretch !important; }
          .blog-desc { text-align: justify !important; text-justify: inter-word; }
          .blog-read-more { justify-content: flex-start !important; }
          .blog-modal-body { padding: 22px 18px 26px !important; }
          .blog-modal-para { text-align: justify !important; text-justify: inter-word; }
          .blog-modal-actions { justify-content: center !important; }
        }
      `}</style>
    </section>
  );
}
