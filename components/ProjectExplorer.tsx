'use client';

import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, type CardData } from '@/lib/types';
import { IndexCard } from './Cards';

const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function ProjectExplorer({ projects }: { projects: CardData[] }) {
  const [active, setActive] = useState<string>('All');

  // Deep link: /projects/#machine-learning
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      const match = CATEGORIES.find((c) => slugify(c) === h);
      setActive(match ?? 'All');
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const counts = useMemo(() => {
    const m: Record<string, number> = { All: projects.length };
    for (const c of CATEGORIES) m[c] = projects.filter((p) => p.category === c || p.tags.includes(c)).length;
    return m;
  }, [projects]);

  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active || p.tags.includes(active as never));

  const pick = (c: string) => {
    setActive(c);
    history.replaceState(null, '', c === 'All' ? window.location.pathname : `#${slugify(c)}`);
  };

  return (
    <>
      <div role="group" aria-label="Filter by category" className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {['All', ...CATEGORIES].map((c) => {
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              onClick={() => pick(c)}
              aria-pressed={on}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border-[1.5px] px-[18px] text-sm font-bold transition-colors ${on ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink hover:border-navy'}`}
            >
              {c}
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${on ? 'bg-accent text-navy' : 'bg-surface text-muted'}`}>{counts[c]}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
        {active !== 'All' && <> in <b className="text-navy">{active}</b></>}
      </p>

      <ul className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((p) => (
          <li key={p.slug}>
            <IndexCard p={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
