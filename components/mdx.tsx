// Building blocks you can use inside content/projects/*.mdx.
// See README.md → "Writing a case study" for examples.
import type { ReactNode } from 'react';
import { Container, Em } from './ui';
import { Placeholder } from './Visuals';

/** A numbered section. `dark` puts it on the navy band. */
export function Section({ n, eyebrow, title, em, dark = false, children }: { n?: string; eyebrow: string; title: string; em?: string; dark?: boolean; children: ReactNode }) {
  const inner = (
    <Container>
      <p className={`text-sm font-bold ${dark ? 'text-accent' : 'text-blue'}`}>
        {n ? `${n} — ` : '— '}
        {eyebrow}
      </p>
      <h2 className="mt-2 text-[1.875rem] leading-[1.12] font-extrabold tracking-[-0.02em] sm:text-[2.375rem]">
        {title} {em && <Em onDark={dark}>{em}</Em>}
      </h2>
      <div className={`prose-case mt-5 ${dark ? '[&_p]:text-pale [&_strong]:text-white' : ''}`}>{children}</div>
    </Container>
  );
  if (dark)
    return <section className="mt-20 rounded-t-[32px] bg-navy pb-20 pt-16 text-white sm:mt-24 sm:rounded-t-[40px] sm:pb-24 sm:pt-20">{inner}</section>;
  return <section className="pt-16 text-ink sm:pt-20 [&_h2]:text-navy">{inner}</section>;
}

export function BeforeAfter({ before, after }: { before: string[]; after: string[] }) {
  const row = (label: string, items: string[], on: boolean) => (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <span className={`w-20 shrink-0 text-[13px] font-extrabold ${on ? 'text-navy' : 'text-muted'}`}>{label}</span>
      {items.map((t, i) => (
        <span key={t} className="flex items-center gap-2.5">
          <span className={`rounded-2xl px-4 py-3 text-sm ${on ? 'bg-navy font-bold text-white' : 'border-[1.5px] border-dashed border-blue-soft bg-white font-semibold'}`}>{t}</span>
          {i < items.length - 1 && (
            <span aria-hidden="true" className={`font-extrabold ${on ? 'text-navy' : 'text-blue-soft'}`}>→</span>
          )}
        </span>
      ))}
    </div>
  );
  return (
    <div className="not-prose my-8 flex max-w-none flex-col gap-5 rounded-3xl bg-surface p-5 sm:p-7">
      {row('BEFORE', before, false)}
      {row('AFTER', after, true)}
    </div>
  );
}

/** Numbered cards. The 1st and 4th are dark for rhythm. */
export function Decisions({ items }: { items: { h: string; p: string }[] }) {
  return (
    <div className={`my-8 grid max-w-none grid-cols-1 gap-5 ${items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {items.map((d, i) => {
        const dark = items.length === 3 ? i === 1 : i === 0 || i === 3;
        return (
          <div key={d.h} className={`rounded-3xl p-6 ${dark ? 'bg-navy text-white' : 'border border-line bg-surface text-ink'}`}>
            <span className={`flex h-11 w-11 items-center justify-center rounded-full font-extrabold ${dark ? 'bg-accent text-navy' : 'bg-white text-navy'}`}>{i + 1}</span>
            <h3 className="mt-4 text-[1.1875rem] font-extrabold">{d.h}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed opacity-90" style={{ maxWidth: 'none', fontSize: '14.5px' }}>{d.p}</p>
          </div>
        );
      })}
    </div>
  );
}

export function Tools({ items }: { items: string[] }) {
  return (
    <div className="my-6 flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="rounded-full border border-line bg-surface px-3.5 py-2 text-[13px] font-bold">{t}</span>
      ))}
    </div>
  );
}

/** Screenshot slot: pass `src` once you have the image, otherwise a labelled placeholder shows. */
export function Figure({ src, alt = '', caption, label }: { src?: string; alt?: string; caption?: string; label?: string }) {
  return (
    <figure className="m-0">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" className="w-full rounded-3xl border border-line shadow-[0_12px_32px_rgba(20,40,75,.08)]" />
      ) : (
        <Placeholder label={label ?? 'Screenshot coming soon'} />
      )}
      {caption && <figcaption className="mt-2.5 text-[13px] text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function Figures({ children, cols = 2 }: { children: ReactNode; cols?: 1 | 2 }) {
  return <div className={`my-8 grid max-w-none grid-cols-1 gap-8 ${cols === 2 ? 'md:grid-cols-2' : ''}`}>{children}</div>;
}

/** Big result numbers, for the dark section. */
export function Results({ items }: { items: { v: string; of?: string; text: string }[] }) {
  return (
    <div className="my-8 grid max-w-none grid-cols-1 gap-5 md:grid-cols-2">
      {items.map((r) => (
        <div key={r.text} className="rounded-[28px] bg-navy-2 p-7 sm:p-9">
          <div className="text-[3.5rem] leading-none font-extrabold tracking-[-0.03em] text-accent sm:text-[4.5rem]">
            {r.v}
            {r.of && <span className="text-blue-soft">{r.of}</span>}
          </div>
          <p className="mt-4 text-base leading-relaxed text-pale" style={{ maxWidth: 'none' }}>{r.text}</p>
        </div>
      ))}
    </div>
  );
}

export function DotMatrix({ total, highlight, label }: { total: number; highlight: number; label: string }) {
  // Highlighted cells are spread evenly; positions are illustrative.
  const step = total / highlight;
  const hits = new Set(Array.from({ length: highlight }, (_, i) => Math.floor(step * i + step / 2)));
  return (
    <div className="my-8 max-w-none rounded-[28px] bg-navy-2 p-7 sm:p-9">
      <div className="flex flex-wrap gap-[5px]" role="img" aria-label={label}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`block h-4 w-4 rounded ${hits.has(i) ? 'bg-accent' : 'shadow-[inset_0_0_0_1.5px_#4A6A8E]'}`} />
        ))}
      </div>
      <p className="mt-4 text-base leading-relaxed text-pale" style={{ maxWidth: 'none' }}>{label}</p>
    </div>
  );
}

export function Table({ head, rows, title }: { head: string[]; rows: string[][]; title?: string }) {
  return (
    <div className="my-8 max-w-none overflow-hidden rounded-[28px] bg-white p-5 text-ink sm:p-8">
      {title && <h3 className="mb-4 text-lg font-extrabold text-navy">{title}</h3>}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-[14.5px]">
          <thead>
            <tr className="border-b-2 border-navy text-[13px] text-muted">
              {head.map((h) => <th key={h} className="py-2.5 pr-4 font-extrabold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.join()} className="border-b border-line align-top">
                {r.map((c, i) => <td key={i} className={`py-3.5 pr-4 leading-snug ${i === 0 ? 'font-extrabold text-navy' : i === r.length - 1 && r.length > 2 ? 'font-bold text-navy' : 'text-muted'}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Horizontal bar chart from real values. */
export function Bars({ title, note, max, items, unit = '' }: { title: string; note?: string; max: number; items: { label: string; value: number; sub?: string }[]; unit?: string }) {
  return (
    <div className="my-8 max-w-none rounded-[28px] border border-line bg-white p-5 text-ink sm:p-8">
      <h3 className="text-lg font-extrabold text-navy">{title}</h3>
      {note && <p className="mt-1 text-[13px] text-muted" style={{ fontSize: '13px' }}>{note}</p>}
      <div className="mt-5 flex flex-col gap-3">
        {items.map((it) => (
          <div key={it.label} className="grid grid-cols-[minmax(0,130px)_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[180px_1fr_auto]">
            <span className="truncate font-semibold">{it.label}</span>
            <span className="h-3.5 overflow-hidden rounded-full bg-surface">
              <span className="block h-full rounded-full bg-navy" style={{ width: `${(it.value / max) * 100}%` }} />
            </span>
            <span className="min-w-[3ch] text-right font-extrabold tabular-nums text-navy">
              {max <= 10 ? it.value.toFixed(1) : it.value}
              {unit}
              {it.sub && <span className="ml-1.5 font-medium text-muted">{it.sub}</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Cards({ items }: { items: string[] }) {
  return (
    <div className="my-8 grid max-w-none grid-cols-1 gap-5 md:grid-cols-3">
      {items.map((t) => (
        <div key={t} className="rounded-3xl border border-line bg-surface p-6 text-[15.5px] leading-relaxed font-semibold">{t}</div>
      ))}
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <div className="my-6 max-w-[70ch] rounded-2xl border-l-4 border-accent bg-surface px-5 py-4 text-[14.5px] leading-relaxed">{children}</div>;
}

export const mdxComponents = { Section, BeforeAfter, Decisions, Tools, Figure, Figures, Results, DotMatrix, Table, Bars, Cards, Note };
