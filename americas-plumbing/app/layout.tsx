import type { Metadata } from "next";
import Script from "next/script";
import { DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ChatBot from "@/app/components/ChatBot";
import LeadPopup from "@/app/components/LeadPopup";
import MetaPixel from "@/app/components/MetaPixel";
import CallTracking from "@/app/components/CallTracking";
import { GOOGLE_ADS_ID } from "@/app/lib/gtag";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.americasplumbing.com'),
  alternates: { canonical: '/' },
  title: {
    default: "Plumber in San Jacinto, CA | Same-Day Service | America's Plumbing",
    template: "%s | America's Plumbing",
  },
  description:
    "America's Plumbing — licensed C-36 plumber in San Jacinto, CA serving Riverside & South Orange County. Same-day service, free estimates. Call (949) 379-0082.",
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: "America's Plumbing",
    title: "Plumber in San Jacinto, CA | Same-Day Service | America's Plumbing",
    description:
      "Licensed C-36 plumber in San Jacinto, CA. Serving Riverside County & South Orange County. Same-day service, free estimates.",
    images: [
      {
        url: '/plumb.jpg',
        width: 1200,
        height: 630,
        alt: "America's Plumbing — San Jacinto, CA",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Plumber in San Jacinto, CA | Same-Day Service | America's Plumbing",
    description:
      "Licensed C-36 plumber in San Jacinto, CA. Serving Riverside County & South Orange County. Same-day service, free estimates.",
    images: ['/plumb.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${jakarta.variable}`}>
      <head>
        {/* Google tag (gtag.js) — Google Ads conversion tracking */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>
      </head>
      <body className="antialiased overflow-x-hidden">
        {children}
        <MetaPixel />
        <CallTracking />
        <ChatBot />
        <LeadPopup />
      </body>
    </html>
  );
}
