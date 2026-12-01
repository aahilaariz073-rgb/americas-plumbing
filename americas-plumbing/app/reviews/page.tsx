import type { Metadata } from 'next';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';
import PageCTA from '@/app/components/PageCTA';
import ScrollReveal from '@/app/components/ScrollReveal';
import { BUSINESS, GOOGLE_REVIEW_URL, GOOGLE_PROFILE_URL } from '@/app/data/business';
import { customerReviews, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/app/data/reviews';

export const metadata: Metadata = {
  alternates: { canonical: '/reviews' },
  title: "5-Star Plumber Reviews | San Jacinto & Southern CA",
  description: "Real 5.0-star Google reviews of America's Plumbing in San Jacinto & Hemet. Licensed C-36 plumber, 25+ years of honest work and fair pricing.",
};

// Real Google reviews only — see app/data/reviews.ts.
const reviews = customerReviews;

const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.americasplumbing.com' }, { '@type': 'ListItem', position: 2, name: 'Reviews', item: 'https://www.americasplumbing.com/reviews' }] };

// No Review/AggregateRating schema here: these are Google reviews of this
// business, which Google's review-snippet guidelines don't allow us to mark up.

export default function ReviewsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Nav />
      <main>
        {/* Page header */}
        <section style={{ background: '#102a6b', padding: '80px 28px 72px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '45%', height: '130%', background: '#1A52BE', clipPath: 'polygon(18% 0%,100% 0%,100% 100%,0% 100%)', opacity: 0.07 }} />
          </div>
          <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
              <a href="/" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', textDecoration: 'none' }}>Home</a>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>›</span>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>Reviews</span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ width: '28px', height: '2px', background: '#C8202A' }} />
              <span style={{ color: '#C8202A', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase' }}>5.0 on Google</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-newsreader), serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, color: '#fff', lineHeight: 1.05, letterSpacing: '-0.01em', marginBottom: '20px' }}>
              What Our Customers<br />
              <span style={{ color: '#C8202A' }}>Are Saying</span>
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#F5C518', fontSize: '1.4rem', letterSpacing: '3px' }}>★★★★★</span>
              <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', textDecoration: 'underline' }}>
                {GOOGLE_RATING} · {GOOGLE_REVIEW_COUNT} Google reviews
              </a>
            </div>
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(to right,#C8202A 0%,#1A52BE 50%,#C8202A 100%)' }} />
        </section>

        {/* Reviews grid */}
        <section style={{ background: '#f7f8fc', padding: '80px 28px' }}>
          <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px',
            }}>
              {reviews.map((r, i) => (
                <ScrollReveal key={r.name} style={{ background: '#fff', border: '1px solid #e8eaf0', borderTop: `3px solid ${i % 3 === 1 ? '#1A52BE' : '#C8202A'}`, borderRadius: '4px', padding: '36px 32px' }}>
                  <div style={{
                    fontFamily: 'var(--font-newsreader), serif',
                    fontSize: '4rem', color: i % 3 === 1 ? '#1A52BE' : '#C8202A',
                    lineHeight: 0.7, marginBottom: '20px', fontWeight: 400, opacity: 0.4
                  }}>
                    &ldquo;
                  </div>
                  <p style={{ color: '#5a5e72', fontSize: '0.975rem', lineHeight: 1.75, marginBottom: '28px' }}>
                    {r.quote}
                  </p>
                  <div style={{ borderTop: '1px solid #e8eaf0', paddingTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ color: '#102a6b', fontWeight: 700, fontSize: '0.9rem' }}>{r.name}</div>
                      <div style={{ color: '#9b9eb0', fontSize: '0.78rem', marginTop: '3px' }}>Google review</div>
                    </div>
                    <span style={{ color: '#F5C518', fontSize: '0.85rem' }}>★★★★★</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Google CTA */}
            <ScrollReveal style={{ textAlign: 'center', paddingTop: '64px' }}>
              <p style={{ marginBottom: '16px' }}>
                <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#1A52BE', fontWeight: 700, fontSize: '0.95rem' }}>
                  Read all {GOOGLE_REVIEW_COUNT} reviews on Google →
                </a>
              </p>
              <p style={{ color: '#9b9eb0', fontSize: '0.9rem', marginBottom: '20px' }}>
                {GOOGLE_REVIEW_URL
                  ? 'Happy with our work? Leave us a review on Google.'
                  : 'Happy with our work? Give us a call — we would love to hear about it.'}
              </p>
              {/* Rendered only once GOOGLE_REVIEW_URL is filled in from the
                  Google Business Profile dashboard → Ask for reviews. Shipping
                  a placeholder link sends customers to a dead page and costs
                  the reviews this section exists to collect. */}
              {GOOGLE_REVIEW_URL ? (
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block', background: '#C8202A', color: '#fff',
                    fontSize: '0.875rem', fontWeight: 700, padding: '14px 32px',
                    borderRadius: '4px', textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase'
                  }}
                >
                  Leave a Google Review
                </a>
              ) : (
                <a
                  href={`tel:${BUSINESS.telephone}`}
                  style={{
                    display: 'inline-block', background: '#C8202A', color: '#fff',
                    fontSize: '0.875rem', fontWeight: 700, padding: '14px 32px',
                    borderRadius: '4px', textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase'
                  }}
                >
                  Call {BUSINESS.telephoneDisplay}
                </a>
              )}
            </ScrollReveal>
          </div>
        </section>

        <PageCTA />
      </main>
      <Footer />
    </>
  );
}
