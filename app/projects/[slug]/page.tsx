import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import type { ReactNode } from 'react';
import Contact from '@/components/Contact';
import { mdxComponents } from '@/components/mdx';
import { Arrow, Container, Tag } from '@/components/ui';
import { ProjectVisual } from '@/components/Visuals';
import { getNext, getProject, getProjects } from '@/lib/projects';
import { site } from '@/lib/site';

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  // Link previews show the project's own screenshot when it has one.
  const image = p.visual?.type === 'image' ? { url: p.visual.src, alt: p.visual.alt } : { url: '/images/og.png', width: 1200, height: 630, alt: p.title };
  const title = `${p.title} — ${site.name}`;
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: { title, description: p.summary, url: `/projects/${p.slug}/`, siteName: site.name, type: 'article', images: [image] },
    twitter: { card: 'summary_large_image', title, description: p.summary, images: [image.url] },
  };
}

/** Navy pill heading, one per block of the project sheet. */
function Label({ children }: { children: ReactNode }) {
  return <h2 className="inline-flex rounded-full bg-navy px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[.08em] text-white">{children}</h2>;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = getNext(slug);

  const facts = [
    ...(p.year ? [{ k: 'Year', v: p.year }] : []),
    ...(p.domain ? [{ k: 'Domain', v: p.domain }] : []),
    ...(p.meta ?? []),
  ];
  const overview = p.overview ?? p.summary;
  const results = (p.stats ?? []).slice(0, 3);

  return (
    <>
      {/* HEADER */}
      <section className="pb-8 pt-8 sm:pt-12">
        <Container>
          <Link href="/projects/" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-navy hover:text-blue">
            <Arrow className="rotate-180" /> All projects
          </Link>
          <div className="mt-3 flex flex-wrap gap-2">
            <Tag>{p.category}</Tag>
            {p.tags.length > 0 && <Tag tone="soft">{p.tags.join(' · ')}</Tag>}
            {p.status && <Tag tone="outline">{p.status}</Tag>}
          </div>
          <h1 className="mt-4 max-w-[22ch] text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[2.5rem] lg:text-[3rem]">{p.title}</h1>
          {facts.length > 0 && (
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt className="text-[11.5px] font-extrabold uppercase tracking-[.08em] text-muted">{f.k}</dt>
                  <dd className="mt-0.5 text-sm font-bold text-navy">{f.v}</dd>
                </div>
              ))}
            </dl>
          )}
          {p.links && p.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.map((l, i) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 text-sm font-bold transition-colors ${i === 0 ? 'bg-navy text-white hover:bg-navy-2' : 'border-[1.5px] border-navy text-navy hover:bg-navy hover:text-white'}`}>
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* PROJECT SHEET */}
      <section>
        <Container>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Left: overview, contributions, tools */}
            <div className="flex flex-col gap-8 rounded-[28px] bg-surface p-6 sm:p-8">
              <div>
                <Label>Project overview</Label>
                <p className="mt-4 text-[15.5px] leading-relaxed">{overview}</p>
              </div>
              {p.contributions && p.contributions.length > 0 && (
                <div>
                  <Label>Key contributions</Label>
                  <ul className="mt-4 flex flex-col gap-3.5">
                    {p.contributions.map((c) => (
                      <li key={c.h} className="flex gap-3 text-[15px] leading-relaxed">
                        <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-accent" />
                        <span>
                          <strong className="font-extrabold text-navy">{c.h}:</strong> {c.p}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <Label>Tools &amp; method</Label>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tools.map((t) => (
                    <span key={t} className="rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-bold text-navy">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: results and documentation */}
            <div className="flex flex-col gap-6 rounded-[28px] border border-line bg-white p-6 sm:p-8">
              <Label>Result &amp; documentation</Label>
              {results.length > 0 && (
                <dl className={`grid grid-cols-1 gap-3 ${results.length === 3 ? 'sm:grid-cols-3' : results.length === 2 ? 'sm:grid-cols-2' : ''}`}>
                  {results.map((s) => (
                    <div key={s.l} className="rounded-2xl border-[1.5px] border-navy px-4 py-3.5">
                      <dt className="sr-only">{s.l}</dt>
                      <dd className="text-[1.5rem] leading-tight font-extrabold tracking-[-0.02em] text-navy">{s.v}</dd>
                      <dd className="mt-1 text-[13px] leading-snug font-semibold text-muted">{s.l}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="rounded-2xl bg-navy p-3 sm:p-5">
                <ProjectVisual visual={p.visual} />
                {p.visual?.type === 'mock' && <p className="mt-3 text-[12.5px] text-on-navy">Illustration with dummy data.</p>}
              </div>
              {p.gallery && p.gallery.length > 0 && (
                <div className={`grid grid-cols-1 gap-5 ${p.gallery.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                  {p.gallery.map((g) => (
                    <figure key={g.src} className="m-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={g.src} alt={g.alt} loading="lazy" className="w-full rounded-2xl border border-line" />
                      {g.caption && <figcaption className="mt-2 text-[13px] leading-snug text-muted">{g.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* FULL CASE STUDY (optional, collapsed) */}
      {p.hasBody && (
        <section className="pt-6">
          <details className="group">
            <summary className="mx-auto block w-full max-w-[1240px] cursor-pointer list-none px-5 sm:px-8 [&::-webkit-details-marker]:hidden">
              <span className="flex min-h-[56px] items-center justify-between gap-4 rounded-full border-[1.5px] border-navy px-6 text-[15px] font-bold text-navy transition-colors hover:bg-navy hover:text-white">
                <span>
                  <span className="group-open:hidden">Read the full case study</span>
                  <span className="hidden group-open:inline">Hide the full case study</span>
                </span>
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">
                  <Arrow className="rotate-90" />
                </span>
              </span>
            </summary>
            <article>
              <MDXRemote source={p.body} components={mdxComponents} options={{ blockJS: false }} />
            </article>
          </details>
        </section>
      )}

      {/* NEXT */}
      <section className="pb-6 pt-16 sm:pt-20">
        <Container>
          <Link href={`/projects/${next.slug}/`} className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-accent px-6 py-7 text-navy transition-transform hover:-translate-y-0.5 sm:px-10 sm:py-9">
            <span>
              <span className="block text-sm font-bold">Next project</span>
              <span className="mt-1 block text-[1.5rem] leading-tight font-extrabold tracking-[-0.02em] sm:text-[2rem]">{next.title}</span>
            </span>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy sm:h-[60px] sm:w-[60px]">
              <Arrow color="#FFFFFF" />
            </span>
          </Link>
        </Container>
      </section>
      <Contact />
    </>
  );
}
