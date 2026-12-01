// ──────────────────────────────────────────────────────────────
// Real customer reviews, copied word for word from America's Plumbing's
// Google Business Profile. Never add a review here that does not exist on
// Google (or another public review site) — invented testimonials are banned
// by the FTC's fake-review rule (16 CFR Part 465) and can trigger a Google
// manual action.
//
// No Review / AggregateRating schema is built from these: Google's review
// snippet guidelines exclude a business marking up reviews of itself, and
// reviews collected on another site (Google) must not be re-aggregated.
// ──────────────────────────────────────────────────────────────

export interface CustomerReview {
  name: string;   // as shown on Google, shortened to first name + initial
  quote: string;  // verbatim
  source: 'Google';
}

// Total shown on the Google profile — update when the count changes.
export const GOOGLE_REVIEW_COUNT = 19;
export const GOOGLE_RATING = '5.0';

export const customerReviews: CustomerReview[] = [
  {
    name: 'Mike I.',
    quote: 'Joe has been servicing All my rentals and personal residence for over 25 years. He is a competent plumber reliable with fair pricing. He leaves the job neat and clean. I highly recommend him',
    source: 'Google',
  },
  {
    name: 'Robert',
    quote: 'Joe is the greatest plumber.  He has fixed the main sewer line and numerous leaks at our house for the last 20 years.  He is prompt and always gets the job done.',
    source: 'Google',
  },
  {
    name: 'Gwendy R.',
    quote: 'Great service at a fair price! Joe was able to provide same-day service, arrived promptly, and did an excellent job. I would definitely recommend him to anyone needing reliable plumbing work.',
    source: 'Google',
  },
  {
    name: 'Paul S.',
    quote: 'Joe has been the only one I call whenever I need a plumber. He is reliable, professional, honest, and fair priced. I have been using him for over 5 years and have proudly recommended him to others. I would trust no one else for my plumbing issues.',
    source: 'Google',
  },
  {
    name: 'Harry M.',
    quote: 'Joseph from America’s Plumbing did an excellent job helping me with a plumbing issue at my home. He was professional, honest, and very easy to work with. He quickly identified the problem and fixed it efficiently without any hassle. It’s clear he takes pride in his work and cares about his customers. If you’re looking for reliable and trustworthy plumbing services, I highly recommend America’s Plumbing. Thanks again, Joseph, for the great service!',
    source: 'Google',
  },
  {
    name: 'Leroy P.',
    quote: 'Joe did an excellent job with the plumbing work. He was professional, arrived on time, and quickly fixed the issue without any hassle. The quality of work was great and everything was handled very smoothly. I highly recommend Joe if you’re looking for a reliable and skilled plumber. Great service!',
    source: 'Google',
  },
  {
    name: 'Quan T.',
    quote: 'He’s an honest contractor and definitely an expert in his field.  Highly recommended.',
    source: 'Google',
  },
  {
    name: 'Laura H.',
    quote: 'Joe is the best plumber and the nicest man! He’s extremely reasonable too! I rate my experience a 20 out of 10!',
    source: 'Google',
  },
];
