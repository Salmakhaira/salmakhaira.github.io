import { Container, Em, Pill } from '@/components/ui';

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <p className="text-sm font-bold text-blue">— 404</p>
        <h1 className="mt-2 text-[2.5rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.5rem]">
          This page is <Em>missing</Em>.
        </h1>
        <p className="mt-4 max-w-[48ch] text-base leading-relaxed">The link may be old. Everything I’ve built is on the projects page.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Pill href="/projects/" arrow>All projects</Pill>
          <Pill href="/" variant="outline">Home</Pill>
        </div>
      </Container>
    </section>
  );
}
