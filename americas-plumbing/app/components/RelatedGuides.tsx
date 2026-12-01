import type { BlogPost } from '@/app/data/blog';

// Contextual links from money pages (services, cities) to the blog posts that
// support them — so the blog's topical relevance flows back to the pages that
// generate calls. Renders nothing when there are no matching posts.
export default function RelatedGuides({ posts, heading }: { posts: BlogPost[]; heading: string }) {
  if (posts.length === 0) return null;
  return (
    <section style={{ background: '#fff', padding: '64px 28px', borderTop: '1px solid #e8eaf0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
          <div style={{ width: '24px', height: '2px', background: '#C8202A' }} />
          <h2 style={{ color: '#C8202A', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase' }}>
            {heading}
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          {posts.map(p => (
            <a key={p.slug} href={`/blog/${p.slug}`} className="rel-card" style={{
              background: '#f7f8fc', border: '1px solid #e8eaf0',
              borderRadius: '8px', padding: '24px',
              textDecoration: 'none', display: 'block',
            }}>
              <div style={{ color: '#9b9eb0', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>
                {p.category}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-newsreader), serif',
                fontSize: '1rem', fontWeight: 700, color: '#102a6b',
                marginBottom: '12px', lineHeight: 1.3,
              }}>
                {p.title}
              </h3>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#C8202A' }}>Read the guide →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
