import Link from 'next/link';
import type { ReactNode } from 'react';

export function Arrow({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return <p className={`text-sm font-semibold ${onDark ? 'text-accent' : 'text-blue'}`}>— {children}</p>;
}

/** Section title with an italic emphasised part. */
export function Heading({ children, as: Tag = 'h2', className = '' }: { children: ReactNode; as?: 'h1' | 'h2'; className?: string }) {
  return <Tag className={`mt-2 text-[2rem] leading-[1.1] font-extrabold tracking-[-0.02em] sm:text-[2.5rem] lg:text-[2.75rem] ${className}`}>{children}</Tag>;
}

export function Em({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return <span className={`italic ${onDark ? 'text-accent' : 'text-blue'}`}>{children}</span>;
}

type PillProps = { href: string; children: ReactNode; variant?: 'navy' | 'outline' | 'light' | 'outline-light'; external?: boolean; download?: boolean; arrow?: boolean; title?: string };

export function Pill({ href, children, variant = 'navy', external, download, arrow, title }: PillProps) {
  const styles = {
    navy: 'bg-navy text-white hover:bg-navy-2',
    outline: 'border-[1.5px] border-navy text-navy hover:bg-navy hover:text-white',
    light: 'bg-white text-navy hover:bg-pale',
    'outline-light': 'border-[1.5px] border-white text-white hover:bg-white hover:text-navy',
  }[variant];
  const cls = `inline-flex min-h-[52px] items-center gap-3 rounded-full font-bold text-[15px] transition-colors ${arrow ? 'pl-6 pr-2' : 'px-6'} ${styles}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-accent">
          <Arrow color="#14284B" />
        </span>
      )}
    </>
  );
  if (external || download || href.startsWith('mailto:')) {
    return (
      <a href={href} title={title} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(download ? { download: true } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} title={title} className={cls}>
      {inner}
    </Link>
  );
}

export function Tag({ children, tone = 'accent' }: { children: ReactNode; tone?: 'accent' | 'soft' | 'outline' | 'dark' }) {
  const styles = {
    accent: 'bg-accent text-navy font-extrabold',
    soft: 'bg-line text-navy font-bold',
    outline: 'border-[1.5px] border-navy text-navy font-bold',
    dark: 'border-[1.5px] border-blue text-white font-bold',
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-[12.5px] leading-none ${styles}`}>{children}</span>;
}

export function Icon({ name }: { name: 'chart' | 'flow' | 'brain' | 'screen' }) {
  const d = {
    chart: 'M3 3v18h18M7 15v3M12 10v8M17 6v12',
    flow: 'M4 7h16M4 12h10M4 17h6M17 14l3 3-3 3',
    brain: 'M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
    screen: 'M3 5h18v12H3zM8 21h8M12 17v4',
  }[name];
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
