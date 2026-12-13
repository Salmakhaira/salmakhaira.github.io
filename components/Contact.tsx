import { Container, Pill } from './ui';
import { site, mailto } from '@/lib/site';

export default function Contact() {
  return (
    <section id="contact" className="pb-10 pt-4 sm:pb-16">
      <Container>
        <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 text-white sm:rounded-[32px] sm:px-14 sm:py-14">
          <div aria-hidden="true" className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-accent" />
          <div className="relative flex flex-wrap items-center justify-between gap-8">
            <h2 className="max-w-[16ch] text-[2rem] leading-[1.1] font-extrabold tracking-[-0.02em] sm:text-[2.875rem]">
              Hiring a Data Analyst? <span className="italic text-accent">Let’s talk.</span>
            </h2>
            <div className="w-full sm:w-auto">
              <div className="flex flex-wrap gap-3">
                <Pill href={mailto} variant="light" title={`Send an email to ${site.email}`}>
                  <span className="break-all">{site.email}</span>
                </Pill>
                <Pill href={site.cv} variant="outline-light" download>
                  Download CV
                </Pill>
              </div>
              <p className="mt-3 px-1 text-[13px] text-white/70">Click the address to send me an email.</p>
            </div>
          </div>
        </div>
        <footer className="flex flex-wrap justify-between gap-x-6 gap-y-3 px-1 pt-6 text-[13px] text-muted">
          <span>© {new Date().getFullYear()} {site.name} · Jakarta</span>
          <span className="flex gap-5">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-navy">GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-navy">LinkedIn</a>
            <a href={mailto} title={`Send an email to ${site.email}`} className="hover:text-navy">Email</a>
          </span>
        </footer>
      </Container>
    </section>
  );
}
