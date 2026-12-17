import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Antonio } from 'next/font/google';
import './globals.css';

const body = localFont({ src: './montserrat.woff2', weight: '100 900', variable: '--f-body', display: 'swap' });
const display = Antonio({ subsets: ['latin'], weight: 'variable', variable: '--f-display', display: 'swap' });

export const metadata: Metadata = {
  title: 'ZIN World | Boutique Stays in Canggu & Berawa, Bali',
  description: 'Boutique resort rooms, bamboo and teak pool villas, café, coworking, rooftop and recovery, 100 metres from the beach in Canggu and Berawa, Bali.',
};
export const viewport: Viewport = { themeColor: '#171a18', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${body.variable} ${display.variable}`}><body>{children}</body></html>;
}
