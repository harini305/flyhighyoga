import localFont from 'next/font/local';
import './globals.css';

const display = localFont({
  src: './fonts/josefin-sans-latin-wght-normal.woff2',
  weight: '100 700',
  variable: '--font-display',
  display: 'swap',
});
const body = localFont({
  src: './fonts/mulish-latin-wght-normal.woff2',
  weight: '200 1000',
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://flyhighyoga.com'),
  title: 'Fly High Yoga — Creative Aerial Yoga',
  description:
    'Learn to Fly High and experience the fun and freedom of aerial yoga wherever your heart desires. Explore our Online Classes or become a Certified Teacher. Taught in yoga studios all around the world, FlyHighYoga is a new creative and fun way of practicing aerial yoga.',
  openGraph: { title: 'Fly High Yoga', images: ['/img/hero-1.webp'] },
};

export const viewport = { themeColor: '#2e5e88' };

// Boot: reveal gating + failsafe (content can never stay hidden), reload starts at the top.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion-off');
setTimeout(function(){if(!window.__fhyMotion)d.classList.add('motion-fallback')},2500);
try{history.scrollRestoration='manual'}catch(e){}
if(!location.hash)window.scrollTo(0,0);})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
