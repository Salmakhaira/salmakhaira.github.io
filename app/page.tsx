import type { Metadata } from 'next';
import { CompactCard, FeaturedCard } from '@/components/Cards';
import Contact from '@/components/Contact';
import { Container, Em, Eyebrow, Heading, Icon, Pill } from '@/components/ui';
import { getFeatured, getProjects, toCard } from '@/lib/projects';
import { capabilities, certifications, education, experience, research, ribbon, site, stats, tools } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// Tells search engines who this site is about (shown in Google's knowledge panel and rich results).
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: `${site.url}/`,
  image: `${site.url}/images/og.png`,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
  sameAs: [site.linkedin, site.github],
  alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
  worksFor: experience[0] ? { '@type': 'Organization', name: experience[0].company } : undefined,
  knowsAbout: tools,
};

export default function Home() {
  const featured = getFeatured().map(toCard);
  const [lead, ...rest] = featured;
  const total = getProjects().length;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      {/* HERO */}
      <section className="pb-14 pt-10 sm:pb-20 sm:pt-14">
        <Container className="flex flex-wrap items-center gap-x-10 gap-y-12">
          <div className="min-w-0 flex-[1_1_440px]">
            <span className="inline-block rounded-full border-[1.5px] border-navy bg-white px-4 py-2 text-sm font-semibold">Hello, I’m</span>
            <h1 className="mt-5 text-[2.5rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.25rem] lg:text-[4rem]">
              {site.name},<br />
              <Em>Data Analyst</Em> &amp;<br />BI Developer.
            </h1>
            <p className="mt-5 max-w-[50ch] text-base leading-[1.7] sm:text-[17px]">{site.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Pill href="/projects/" arrow>See my projects</Pill>
              <Pill href={site.cv} variant="outline" download>Download CV</Pill>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-navy">
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:text-blue">GitHub ↗</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:text-blue">LinkedIn ↗</a>            </div>
          </div>

          <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[520px] min-w-0 flex-[1_1_360px]">
            <div aria-hidden="true" className="absolute bottom-[6%] left-1/2 aspect-square w-[100%] -translate-x-1/2 rounded-full border-2 border-dashed border-navy opacity-30" />
            <div className="absolute bottom-0 left-1/2 aspect-square w-[88%] -translate-x-1/2 overflow-hidden rounded-full bg-accent">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/profile.webp" alt={`Portrait of ${site.name}`} width={660} height={614} className="absolute bottom-0 left-1/2 w-[108%] max-w-none -translate-x-1/2" />
            </div>
            <span className="absolute left-0 top-[18%] hidden rounded-full bg-white px-4 py-2.5 text-sm font-bold shadow-[0_8px_24px_rgba(20,40,75,.14)] sm:block">{site.heroChips[0]}</span>
            <span className="absolute right-0 top-[8%] rounded-full bg-navy px-3.5 py-2 text-[13px] font-bold text-white sm:px-4 sm:py-2.5 sm:text-sm">{site.heroChips[1]}</span>
            <span className="absolute bottom-[28%] right-0 hidden rounded-full bg-white px-4 py-2.5 text-sm font-bold shadow-[0_8px_24px_rgba(20,40,75,.14)] sm:block">{site.heroChips[2]}</span>
            <div className="absolute bottom-[6%] left-0 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(20,40,75,.16)]">
              <span className="block h-2.5 w-2.5 rounded-full bg-ok" />
              <span>
                <span className="block text-sm font-extrabold text-navy">Open to work</span>
                <span className="block text-[12.5px] text-muted">{site.availability}</span>
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* RIBBON */}
      <div className="overflow-hidden py-6">
      <div className="-mx-10 -rotate-[1.5deg] overflow-hidden border-y-2 border-navy bg-accent py-3.5 sm:py-4" aria-hidden="true">
        <div className="ribbon-track flex w-max gap-8 whitespace-nowrap text-xl font-extrabold text-navy sm:gap-10 sm:text-[26px]">
          {[...ribbon, ...ribbon].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-8 sm:gap-10">
              {t}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#14284B" strokeWidth="2.6" strokeLinecap="round">
                <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" />
              </svg>
            </span>
          ))}
        </div>
      </div>
      </div>
      <p className="sr-only">Areas of work: {ribbon.join(', ')}.</p>

      {/* WHAT I DO */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Eyebrow>What I do</Eyebrow>
              <Heading className="text-navy">Turning <Em>data</Em> into business impact</Heading>
            </div>
            <p className="max-w-[42ch] text-[15.5px] leading-relaxed">Explore how I apply data, analytics, and technology through real-world projects and practical solutions</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => {
              const dark = i % 2 === 0;
              return (
                <div key={c.title} className={`rounded-3xl p-7 ${dark ? 'bg-navy text-white' : 'border border-line bg-pale text-ink'}`}>
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-navy ${dark ? 'bg-accent' : 'bg-white'}`}>
                    <Icon name={c.icon} />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold">{c.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed opacity-85">{c.text}</p>
                  <p className="mt-4 text-[12.5px] font-bold opacity-75">{c.proof}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SELECTED WORK */}
      <section id="projects" className="rounded-t-[32px] bg-navy pb-20 pt-16 text-white sm:rounded-t-[40px] sm:pb-24 sm:pt-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Eyebrow onDark>Featured projects</Eyebrow>
              <Heading>Selected <Em onDark>work</Em></Heading>
            </div>
            <Pill href="/projects/" variant="light" arrow>View all {total} projects</Pill>
          </div>
          {lead && (
            <div className="mt-10">
              <FeaturedCard p={lead} />
            </div>
          )}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <CompactCard key={p.slug} p={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="scroll-mt-24 pb-10 pt-20 sm:pt-24">
        <Container>
          <Eyebrow>Experience</Eyebrow>
          <Heading className="text-navy">Where I’ve <Em>worked</Em></Heading>
          <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {experience.map((j) => (
              <div key={j.company} className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-line px-3 py-1.5 text-[12.5px] font-extrabold text-navy">{j.period}</span>
                  <span className="text-[13px] text-muted">{j.location}</span>
                </div>
                <h3 className="mt-4 text-[1.375rem] font-extrabold text-navy">{j.company}</h3>
                <p className="mt-1 text-[14.5px] font-semibold text-blue">{j.role}</p>
                <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[14.5px] leading-relaxed">
                  {j.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-y-6 rounded-3xl bg-accent px-2 py-7 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="px-4 text-navy sm:px-6">
                <dt className="sr-only">{s.l}</dt>
                <dd className="text-[1.75rem] font-extrabold tracking-[-0.02em] sm:text-[2.5rem]">{s.v}</dd>
                <dd className="text-[13px] font-semibold sm:text-sm">{s.l}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 pb-20 pt-16 sm:pb-24">
        <Container className="flex flex-wrap items-start gap-12">
          <div className="min-w-0 flex-[1_1_420px]">
            <Eyebrow>About me</Eyebrow>
            <Heading className="text-navy">Data Science graduate, <Em>builder at heart</Em></Heading>
            <p className="mt-5 max-w-[56ch] text-base leading-[1.7]">
              {education.text}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
              {tools.map((t) => (
                <li key={t} className="rounded-full border border-line bg-surface px-3.5 py-2 text-[13.5px] font-semibold">{t}</li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <div className="rounded-3xl bg-navy p-6 text-white sm:p-7">
            <h3 className="text-lg font-extrabold">Research &amp; publication</h3>
            {research.map((r) => (
              <div key={r.title} className="mt-3">
                <p className="text-[15px] leading-snug font-bold">{r.title}</p>
                <p className="mt-1.5 text-[13px] font-semibold text-accent">{r.meta}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-on-navy">{r.text}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-line bg-surface p-6 sm:p-7">
            <h3 className="mb-2 text-lg font-extrabold text-navy">Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.name} className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-b border-line py-3 text-sm last:border-0">
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:text-navy hover:underline">{c.name} ↗</a>
                  ) : (
                    <span className="font-semibold">{c.name}</span>
                  )}
                  <span className="text-muted">{c.meta}</span>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </Container>
      </section>

      <Contact />
    </>
  );
}
