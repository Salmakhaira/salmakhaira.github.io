import type { MetadataRoute } from 'next';
import { getProjects } from '@/lib/projects';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

// Lists the homepage, the project index and every visible project page.
export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects().map((p) => ({
    url: `${site.url}/projects/${p.slug}/`,
    changeFrequency: 'monthly' as const,
    priority: p.featured !== undefined ? 0.8 : 0.6,
  }));
  return [
    { url: `${site.url}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/projects/`, changeFrequency: 'monthly', priority: 0.9 },
    ...projects,
  ];
}
