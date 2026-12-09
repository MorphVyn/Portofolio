import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata = {
  title: 'Ricky Satria Atmaja — Portfolio',
  description:
    'Backend & DevOps engineer, IoT developer and 2D game developer — Computer Science student at UPN "Veteran" Jakarta.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={poppins.variable}>
      <body className="preloading">{children}</body>
    </html>
  );
}
