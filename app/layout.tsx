import type { Metadata, Viewport } from 'next';
import { Kalam, Unbounded } from 'next/font/google';
import { profile } from '@/content/site';
import { Swing } from '@/components/Swing';
import './globals.css';

const kalam = Kalam({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-kalam' });
const unbounded = Unbounded({ subsets: ['latin'], weight: '800', variable: '--font-unbounded' });

export const metadata: Metadata = {
  metadataBase: new URL('https://vinrsr.com'),
  title: { default: `${profile.name} · ${profile.title}`, template: `%s · ${profile.name}` },
  description: profile.line,
  openGraph: { type: 'website', siteName: 'vinrsr.com' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#25303F',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${kalam.variable} ${unbounded.variable}`}>
      <body>
        {children}
        <Swing />
      </body>
    </html>
  );
}
