import Link from 'next/link';
import type { CardData as ProjectMeta } from '@/lib/types';
import { Arrow, Tag } from './ui';
import { ProjectVisual } from './Visuals';

const href = (p: ProjectMeta) => `/projects/${p.slug}/`;

function Tags({ p, dark = false }: { p: ProjectMeta; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag>{p.category}</Tag>
      {p.tags.length > 0 && <Tag tone={dark ? 'dark' : 'soft'}>{p.tags.join(' · ')}</Tag>}
      {p.status && <Tag tone={dark ? 'dark' : 'outline'}>{p.status}</Tag>}
    </div>
  );
}

/** Large card on the homepage, shown on the navy band. */
export function FeaturedCard({ p }: { p: ProjectMeta }) {
  return (
    <article className="flex flex-wrap overflow-hidden rounded-[24px] bg-white text-ink sm:rounded-[28px]">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4 p-6 sm:p-10">
        <Tags p={p} />
        <h3 className="mt-1 text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.02em] text-navy sm:text-[2.125rem]">{p.title}</h3>
        <p className="text-sm font-semibold text-blue">{[p.domain, p.year].filter(Boolean).join(' · ')}</p>
        <p className="text-[15.5px] leading-relaxed">{p.summary}</p>
        {p.stats && (
          <div className="flex flex-wrap gap-x-8 gap-y-4 border-y border-line py-4">
            {p.stats.slice(0, 2).map((s) => (
              <div key={s.l}>
                <div className="text-[1.75rem] font-extrabold text-navy tabular-nums">{s.v}</div>
                <div className="text-[12.5px] text-muted">{s.l}</div>
              </div>
            ))}
          </div>
        )}
        <Link href={href(p)} className="mt-auto inline-flex min-h-[44px] items-center gap-2 text-[15px] font-extrabold text-navy hover:text-blue">
          {p.hasBody ? 'Read case study' : 'View project'} <Arrow />
        </Link>
      </div>
      <div className="flex min-w-0 flex-[1.2_1_420px] items-center bg-pale p-5 sm:p-9">
        <ProjectVisual visual={p.visual} />
      </div>
    </article>
  );
}

/** Medium card on the navy band. */
export function CompactCard({ p }: { p: ProjectMeta }) {
  return (
    <article className="flex flex-col gap-3.5 rounded-[24px] bg-navy-2 p-6 text-white sm:rounded-[28px] sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <Tag>{p.category}</Tag>
        <span className="shrink-0 text-[13px] text-on-navy">{[p.year, p.status].filter(Boolean).join(' · ')}</span>
      </div>
      <h3 className="text-[1.375rem] leading-tight font-extrabold">{p.title}</h3>
      <p className="text-[14.5px] leading-relaxed text-pale">{p.summary}</p>
      {p.highlight && (
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-[1.5rem] font-extrabold text-accent">{p.highlight.v}</span>
          <span className="text-[13px] text-on-navy">{p.highlight.l}</span>
        </div>
      )}
      {/* Same-height preview on every card, so the row lines up. */}
      <div className="mt-auto flex h-[200px] items-start overflow-hidden rounded-2xl bg-white [&>*]:w-full">
        <ProjectVisual visual={p.visual} compact fill />
      </div>
      <Link href={href(p)} className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-extrabold text-white hover:text-accent">
        {p.hasBody ? 'Read case study' : 'View project'} <Arrow />
      </Link>
    </article>
  );
}

/** Card on the All Projects page. */
export function IndexCard({ p }: { p: ProjectMeta }) {
  return (
    <Link href={href(p)} className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white transition-shadow hover:shadow-[0_16px_36px_rgba(20,40,75,.12)]">
      <div className="bg-surface p-4 sm:p-5">
        <div className="pointer-events-none flex h-[210px] items-start overflow-hidden rounded-2xl [&>*]:w-full">
          <ProjectVisual visual={p.visual} compact fill />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <Tag>{p.category}</Tag>
          <span className="shrink-0 text-[13px] text-muted">{[p.year, p.status].filter(Boolean).join(' · ')}</span>
        </div>
        <h3 className="text-lg leading-snug font-extrabold text-navy">{p.title}</h3>
        <p className="text-[14.5px] leading-relaxed">{p.summary}</p>
        <p className="mt-auto pt-2 text-[12.5px] font-semibold text-muted">{p.tools.join(' · ')}</p>
      </div>
    </Link>
  );
}
