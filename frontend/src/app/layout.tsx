import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';

export const viewport: Viewport = {
  themeColor: '#1b6b55',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://calafdoon-frontend.netlify.app'),
  title: 'Calafdoon — Ku Guuleyso Abaalmarin Lacag ah EVC Plus!',
  description: 'Ka qayb gal ololaha abaalmarinta Calafdoon! La deg App-ka, la wadaag asxaabtaada, oo dooro lambarkaaga nasiibka (1 - 1,000) si aad ugu guuleysato lacag EVC Plus ah.',
  manifest: '/manifest.json',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Calafdoon — Ku Guuleyso Abaalmarin Lacag ah EVC Plus!',
    description: 'Ka qayb gal ololaha abaalmarinta Calafdoon! La deg App-ka, la wadaag asxaabtaada, oo dooro lambarkaaga nasiibka si aad ugu guuleysato lacag EVC Plus ah.',
    url: 'https://calafdoon-frontend.netlify.app',
    siteName: 'Calafdoon',
    images: [
      {
        url: 'https://calafdoon-frontend.netlify.app/calafdoon-share-v2.jpg',
        secureUrl: 'https://calafdoon-frontend.netlify.app/calafdoon-share-v2.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Calafdoon — Ku Guuleyso Lacag EVC Plus!',
      },
    ],
    locale: 'so_SO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calafdoon — Ku Guuleyso Abaalmarin Lacag ah EVC Plus!',
    description: 'La deg App-ka, la wadaag asxaabtaada, oo dooro lambarkaaga nasiibka si aad ugu guuleysato lacag EVC Plus ah.',
    images: ['https://calafdoon-frontend.netlify.app/calafdoon-share-v2.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="so">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Calafdoon" />
      </head>
      <body className="antialiased bg-slate-50 text-slate-900">
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function() {});
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
