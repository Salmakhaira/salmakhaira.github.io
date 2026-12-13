// Shared types and constants — safe to import from client components.

export const CATEGORIES = [
  'Business Intelligence',
  'Data Analytics',
  'Data Automation',
  'Machine Learning',
  'Data & Web',
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Visual =
  | { type: 'image'; src: string; alt: string }
  | { type: 'mock'; name: 'branch-summary' | 'market-bars' | 'on-time' | 'aircraft' | 'recommender' | 'cash-ledger' }
  | { type: 'placeholder'; label: string };

export type ProjectMeta = {
  slug: string;
  title: string;
  /** One sentence used on cards. */
  summary: string;
  category: Category;
  /** Extra categories: the project also shows up under these filters. */
  tags: Category[];
  year: string;
  /** e.g. "In pilot", "In progress". Leave out when finished. */
  status?: string;
  /** Short context shown under the title, e.g. "Sales operations". Never a company name. */
  domain?: string;
  /** Lower number = shown first. Projects with `featured` appear on the homepage. */
  order: number;
  featured?: number;
  /** true keeps the project off the site (no card, no page) until it is ready. */
  hidden?: boolean;
  tools: string[];
  meta?: { k: string; v: string }[];
  glance?: { problem: string; did: string; result: string };
  /** 2–3 sentences: the problem and what was built. Shown first on the project page. */
  overview?: string;
  /** 3–4 short bullets: a bold label and one line. */
  contributions?: { h: string; p: string }[];
  /** Extra screenshots under the main visual. */
  gallery?: { src: string; alt: string; caption?: string }[];
  stats?: { v: string; l: string }[];
  links?: { label: string; href: string }[];
  visual?: Visual;
  /** One highlighted number for compact cards. */
  highlight?: { v: string; l: string };
};

export type CardData = ProjectMeta & { hasBody: boolean };
