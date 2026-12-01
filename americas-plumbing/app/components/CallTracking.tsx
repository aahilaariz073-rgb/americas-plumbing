'use client';
import { useEffect } from 'react';

// Phone calls are this business's main lead source, but tapping a `tel:` link
// was never measured. One delegated listener catches every phone link on the
// site (nav, footer, CTAs, blog) and sends a `click_to_call` event to every
// Google tag configured on the page (Google Ads today; GA4 once added).
export default function CallTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (!link || typeof window.gtag !== 'function') return;
      window.gtag('event', 'click_to_call', {
        phone_number: link.getAttribute('href')?.slice(4),
        page_path: window.location.pathname,
      });
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
