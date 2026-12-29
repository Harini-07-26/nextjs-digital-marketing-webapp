import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';

import Navbar from '../components/navbar';
import { Footer } from '../components/footer';
import { AuthProvider } from '../components/auth/AuthProvider';
import RouteChangeLoader from '../components/common/RouteChangeLoader';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://growthvoice.in'),
  title: 'Digital Marketing Agency in Chennai',
  description:
    'Grow your business with GrowthVoice, a leading digital marketing agency in Chennai offering AI-powered marketing, SEO, Google Ads, social media, and web solutions.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Digital Marketing Agency in Chennai ',
    description:
      'Grow your business with GrowthVoice, a leading digital marketing agency in Chennai offering AI-powered marketing, SEO, Google Ads, social media, and web solutions.',
    url: 'https://growthvoice.in',
    siteName: 'GrowthVoice',
    locale: 'en_IN',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Marketing Agency in Chennai',
    description:
      'Grow your business with GrowthVoice, a leading digital marketing agency in Chennai offering AI-powered marketing, SEO, Google Ads, social media, and web solutions.'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Theme initialization */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');

                  if (saved === 'light') {
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `
          }}
        />

        {/* Google Analytics */}
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />

            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}

        <AuthProvider>
          <RouteChangeLoader />
          <Navbar />

          {children}

          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
