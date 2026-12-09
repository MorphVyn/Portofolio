import { Oxanium, Barlow } from 'next/font/google';
import './globals.css';

const display = Oxanium({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-display',
});

const body = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-body',
});

export const metadata = {
  title: 'Ricky Satria Atmaja — Portfolio',
  description:
    'Backend & full-stack engineer, IoT developer and 2D game developer — Computer Science student at UPN "Veteran" Jakarta.',
};

export const viewport = { themeColor: '#F4F6F9' };

// Jalan sebelum halaman tampil: putar intro hanya sekali per tab & bukan untuk "reduce motion".
const introScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('rsa-intro')){document.documentElement.classList.add('intro')}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
