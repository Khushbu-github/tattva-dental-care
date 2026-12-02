import { useState } from 'react';
import { BLOG_POSTS } from '../data/siteData';

const TAGS = ['Orthodontics', 'Restoration', 'Family Care', 'Implants', 'Invisalign', 'Root Canal', 'Pediatric', 'Laser'];
const TAG_COLORS = ['#E67E22','#14B8A6','#8B5CF6','#E67E22','#14B8A6','#EF4444','#F59E0B','#8B5CF6'];

function BlogCard({ post, index, onClick }) {
  // Use inline SVG from siteData (instant, no network needed)
  const imgSrc = post.image;

  return (
    <article
      style={{
        background: 'white', borderRadius: '20px', overflow: 'hidden',
        boxShadow: '0 2px 20px rgba(15,23,42,0.07)', border: '1px solid rgba(15,23,42,0.05)',
        cursor: 'pointer', transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        display: 'flex', flexDirection: 'column',
      }}
      onClick={() => onClick && onClick('blog')}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 48px rgba(15,23,42,0.13)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 20px rgba(15,23,42,0.07)'; }}
    >
      {/* Image */}
      <div style={{ height: '200px', overflow: 'hidden', position: 'relative', background: '#1E293B', flexShrink: 0 }}>
        <img
          src={imgSrc}
          alt={post.title}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }}
          onError={e => { e.target.onerror = null; e.target.style.display = 'none'; }}
          onMouseEnter={e => { e.target.style.transform = 'scale(1.07)'; }}
          onMouseLeave={e => { e.target.style.transform = 'scale(1)'; }}
        />
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.4) 0%, transparent 60%)' }} />
        {/* Tag */}
        <span style={{
          position: 'absolute', top: '12px', left: '12px',
          background: TAG_COLORS[index % TAG_COLORS.length],
          color: 'white', fontSize: '10px', fontWeight: 700,
          padding: '3px 10px', borderRadius: '20px', letterSpacing: '0.5px', textTransform: 'uppercase',
        }}>{TAGS[index % TAGS.length]}</span>
      </div>

      {/* Content */}
      <div className="blog-card-body" style={{ padding: '20px 22px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{
          color: '#0F172A', fontWeight: 700, fontSize: '15px', lineHeight: 1.45,
          marginBottom: '10px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{post.title}</h3>
        <p style={{
          color: '#64748b', fontSize: '13px', lineHeight: 1.7, flex: 1,
          display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          marginBottom: '16px',
        }}>{post.excerpt}</p>
        <div className="blog-read-more" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            color: '#E67E22', fontSize: '13px', fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: '4px',
            transition: 'gap 0.2s',
          }}>
            Read More
            <svg viewBox="0 0 24 24" fill="none" stroke="#E67E22" strokeWidth="2.5" width="13" height="13"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Blog({ showAll = false, setActivePage }) {
  const [expanded, setExpanded] = useState(showAll);
  const posts = expanded ? BLOG_POSTS : BLOG_POSTS.slice(0, 6);

  return (
    <section className="blog-section" style={{ background: '#F8FAFC', padding: '96px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <p style={{ color: '#E67E22', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>LATEST NEWS</p>
          <h2 style={{ color: '#0F172A', fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 900, marginBottom: '8px' }}>From Our Blog</h2>
          <p style={{ color: '#64748b', fontSize: '15px', marginBottom: '14px' }}>Tips, news & insights on dental health</p>
          <div style={{ width: '56px', height: '3px', background: 'linear-gradient(90deg,#E67E22,#F39C12)', borderRadius: '99px', margin: '0 auto' }} />
        </div>

        {/* Grid */}
        <div className="blog-grid" style={{ marginBottom: '40px' }}>
          {posts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} onClick={setActivePage} />
          ))}
        </div>

        {/* View More / Less */}
        {!showAll && BLOG_POSTS.length > 6 && (
          <div style={{ textAlign: 'center' }}>
            <button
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
      <style>{`
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 960px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .blog-section { padding: 56px 16px !important; }
          .blog-grid { grid-template-columns: 1fr; justify-items: center; }
          .blog-grid > * { width: 100%; max-width: 400px; }
          .blog-card-body { text-align: center !important; align-items: center !important; }
          .blog-read-more { justify-content: center !important; }
        }
      `}</style>
    </section>
  );
}
