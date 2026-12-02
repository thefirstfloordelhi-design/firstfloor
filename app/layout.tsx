import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteTitle = 'The First Floor | Rooftop Dining & Restaurant in New Delhi';
const siteDescription =
  'Discover The First Floor, a rooftop dining destination in New Delhi for thoughtfully crafted dishes, refreshing drinks, warm hospitality, and memorable dining experiences.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.thefirstfloordelhi.com'),
  title: siteTitle,
  description: siteDescription,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: '/',
    siteName: 'The First Floor',
    type: 'website',
    images: [
      {
        url: '/opengraph.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/opengraph.jpg'],
  },
  verification: {
    other: {
      'facebook-domain-verification': '6bs9i3xsinmhcd4rng4le3magnsai6',
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="w-full max-w-full overflow-x-hidden">
      <body className="w-full max-w-full overflow-x-hidden">{children}</body>
    </html>
  );
}
