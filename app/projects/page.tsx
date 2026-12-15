import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import ProjectExplorer from '@/components/ProjectExplorer';
import { Container, Em, Eyebrow } from '@/components/ui';
import { getProjects, toCard } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'All projects',
  description: 'Business intelligence, data analytics, automation, machine learning and data & web projects by Salma Khaira Almuna.',
  alternates: { canonical: '/projects/' },
};

export default function ProjectsPage() {
  const projects = getProjects().map(toCard);
  return (
    <>
      <section className="pb-20 pt-12 sm:pt-16">
        <Container>
          <Eyebrow>All projects</Eyebrow>
          <h1 className="mt-2 text-[2.25rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.25rem]">
            Everything I’ve <Em>built</Em>
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed sm:text-[17px]">
            Dashboards, reporting systems, analyses and models — filter by category. A project appears under every category it touches.
          </p>
          <div className="mt-9">
            <ProjectExplorer projects={projects} />
          </div>
        </Container>
      </section>
      <Contact />
    </>
  );
}
