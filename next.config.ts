import type { NextConfig } from 'next';

const seguridad = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

if (process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_SITE_URL && !process.env.VERCEL) {
  console.warn('Falta NEXT_PUBLIC_SITE_URL: los enlaces canónicos, el mapa del sitio y la imagen para compartir apuntarán a localhost.');
}

const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 80, 88],
    deviceSizes: [390, 640, 828, 960, 1080, 1440, 1920, 2560, 3840],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async headers() {
    return [{ source: '/(.*)', headers: seguridad }];
  },
};

export default config;
