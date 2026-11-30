import type { MetadataRoute } from 'next';
import { SITIO } from '@/lib/sitio';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITIO}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITIO}/gratis`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITIO}/legal`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
