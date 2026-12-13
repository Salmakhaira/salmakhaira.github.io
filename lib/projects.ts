import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

import type { ProjectMeta, Category, CardData } from './types';
export * from './types';

export type Project = ProjectMeta & { body: string; hasBody: boolean };

const DIR = path.join(process.cwd(), 'content', 'projects');

function readAll(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
      const { data, content } = matter(raw);
      const slug = file.replace(/\.mdx$/, '');
      return {
        ...(data as Omit<ProjectMeta, 'slug'>),
        tags: (data.tags as Category[]) ?? [],
        tools: (data.tools as string[]) ?? [],
        slug,
        body: content,
        hasBody: content.trim().length > 0,
      };
    })
    .filter((p) => !p.hidden)
    .sort((a, b) => a.order - b.order);
}

// Cache only in production builds; in `next dev` re-read so .mdx edits show on refresh.
let cache: Project[] | null = null;
export function getProjects(): Project[] {
  if (process.env.NODE_ENV !== 'production') return readAll();
  if (!cache) cache = readAll();
  return cache;
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getFeatured(): Project[] {
  return getProjects()
    .filter((p) => p.featured !== undefined)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
}

export function getNext(slug: string): Project {
  const all = getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  return all[(i + 1) % all.length];
}

/** Card-safe data for client components (no MDX body). */
export function toCard(p: Project): CardData {
  const { body: _b, ...rest } = p;
  return rest;
}
