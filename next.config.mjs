/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export -> folder `out/`, bisa di-host di GitHub Pages / Netlify / Vercel.
  output: 'export',
  images: { unoptimized: true },
  // Kalau di-deploy ke subpath (mis. GitHub Pages: /Portofolio), set NEXT_PUBLIC_BASE_PATH=/Portofolio
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
};

export default nextConfig;
