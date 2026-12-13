'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : href.startsWith('/projects') && pathname.startsWith('/projects'));

  return (
    <div className="sticky top-0 z-50 mx-auto w-full max-w-[1240px] px-3 pt-3 sm:px-8 sm:pt-5">
      <header className="rounded-[28px] bg-navy shadow-[0_10px_30px_rgba(20,40,75,.18)]">
        <div className="flex items-center justify-between gap-4 py-2.5 pl-3 pr-2.5 sm:py-3 sm:pl-4 sm:pr-3">
          <Link href="/" className="flex min-h-[44px] items-center gap-2.5 font-bold text-white">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-navy">{site.initials}</span>
            <span className="text-[15px] sm:text-base">{site.shortName}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 text-[14.5px] font-medium lg:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`transition-colors ${isActive(l.href) ? 'text-accent' : 'text-pale hover:text-white'}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.cv} download className="hidden min-h-[44px] items-center rounded-full bg-white px-5 text-sm font-bold text-navy transition-colors hover:bg-pale sm:inline-flex">
              Download CV
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-2 text-white lg:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t border-navy-2 px-3 pb-4 pt-2 lg:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-[48px] items-center rounded-2xl px-4 text-base font-semibold ${isActive(l.href) ? 'text-accent' : 'text-white'}`}
              >
                {l.label}
              </Link>
            ))}
            <a href={site.cv} download className="mt-2 flex min-h-[48px] items-center justify-center rounded-full bg-accent text-base font-bold text-navy sm:hidden">
              Download CV
            </a>
          </nav>
        )}
      </header>
    </div>
  );
}
