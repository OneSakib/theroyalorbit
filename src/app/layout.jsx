import './globals.css';

const url = 'https://theroyalorbit.vercel.app';

export const metadata = {
  metadataBase: new URL(url),
  title: 'The Royal Orbit',
  description: 'The Royal Orbit Home Stay',
  keywords: 'Hotel in Saharanpur,The Royal Orbit,Affordable hotel rooms,Luxury hotel Saharanpur,Best hotel near Court Road,Hotel booking in Saharanpur,Rooms with free Wi-Fi,Hotel with parking Saharanpur',
  verification: { google: '3fBWM1HmnoFQLD6S61nNMRT1bQ7NJ_2mas2oITm5D5g' },
  openGraph: {
    title: 'The Royal Orbit - Best Hotel in Saharanpur',
    description: 'Experience comfort and luxury at The Royal Orbit. Stay in spacious rooms with top-class amenities at an affordable price.',
    url, siteName: 'The Royal Orbit', type: 'website',
    images: [{ url: '/assets/img/image-2.jpg', alt: 'The Royal Orbit Hotel' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Royal Orbit - Best Hotel in Saharanpur',
    description: 'Looking for a comfortable stay in Saharanpur? Book your room at The Royal Orbit now!',
    images: ['/assets/img/image-2.jpg'],
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased index-page">{children}</body>
    </html>
  );
}
