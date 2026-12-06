import './globals.css';
import { SiteProvider } from '@/components/SiteProvider';

const url = 'https://theroyalorbit.vercel.app';

export const metadata = {
  metadataBase: new URL(url),
  title: 'The Royal Orbit – Hotel in Saharanpur',
  description: 'The Royal Orbit – clean, comfortable rooms in Saharanpur with free Wi-Fi and parking at ₹1200 per night.',
  keywords: 'Hotel in Saharanpur,The Royal Orbit,Affordable hotel rooms,Hotel near Court Road,Hotel booking in Saharanpur,Rooms with free Wi-Fi,Hotel with parking Saharanpur',
  verification: { google: '3fBWM1HmnoFQLD6S61nNMRT1bQ7NJ_2mas2oITm5D5g' },
  openGraph: {
    title: 'The Royal Orbit – Best Hotel in Saharanpur',
    description: 'Clean, comfortable rooms with free Wi-Fi and parking at an affordable price.',
    url, siteName: 'The Royal Orbit', type: 'website',
    images: [{ url: '/assets/img/image-2.jpg', alt: 'The Royal Orbit Hotel' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Royal Orbit – Best Hotel in Saharanpur',
    description: 'Looking for a comfortable stay in Saharanpur? Book your room at The Royal Orbit now!',
    images: ['/assets/img/image-2.jpg'],
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

// Sets the saved (or system) theme before first paint, so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;var l=localStorage.getItem('lang');if(l==='hi'||l==='en'){document.documentElement.lang=l}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased index-page">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
