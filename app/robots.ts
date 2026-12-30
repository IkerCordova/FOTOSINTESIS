import type { MetadataRoute } from 'next';
import { sitioUrl } from '@/content/estudio';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${sitioUrl}/sitemap.xml` };
}
