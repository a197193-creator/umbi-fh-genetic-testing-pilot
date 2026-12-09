import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '@/content/site';

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`grid h-9 w-9 place-items-center rounded-lg font-display text-sm font-bold ${light ? 'bg-marigold text-ink' : 'bg-primary text-paper'}`} aria-hidden>
        FH
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-semibold ${light ? 'text-paper' : 'text-ink'}`}>{site.meta.instituteShort}</span>
        <span className={`text-[0.7rem] font-medium uppercase tracking-[0.14em] ${light ? 'text-paper/70' : 'text-muted-foreground'}`}>Proposed FH Pilot</span>
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!('IntersectionObserver' in window)) {
      return () => window.removeEventListener('scroll', onScroll);
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    site.nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled ? 'border-border bg-background/92 backdrop-blur-md' : 'border-transparent bg-background'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
        <a href="#top" data-testid="link-home" aria-label="UMBI Precision Diagnostic Laboratory, proposed FH pilot, back to top" className="flex items-center gap-2.5">
          <span className="relative aspect-[4/5] h-[3.75rem] shrink-0 overflow-hidden rounded-md sm:h-[4.25rem]">
            <img
              src="./design-assets/umbi-pdl-logo.jpg"
              alt="UMBI Precision Diagnostic Laboratory"
              width="1376"
              height="768"
              className="absolute left-1/2 top-1/2 h-[140%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
            />
          </span>
          <span className="text-[0.7rem] font-medium uppercase leading-tight tracking-[0.14em] text-muted-foreground">Proposed FH Pilot</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {site.nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                data-testid={`link-nav-${n.id}`}
                aria-current={active === n.id ? 'location' : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${active === n.id ? 'bg-primary text-paper' : 'text-ink hover:bg-secondary'}`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          data-testid="button-menu"
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-ink lg:hidden"
        >
          {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          Menu
        </button>
      </nav>
      <div id="mobile-nav" inert={!open} className={`grid transition-[grid-template-rows] duration-300 lg:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <ul className="overflow-hidden px-5 sm:px-8">
          {site.nav.map((n, i) => (
            <li key={n.id} className="border-t border-border first:border-t-0">
              <a href={`#${n.id}`} onClick={() => setOpen(false)} data-testid={`link-mobile-nav-${n.id}`} className="flex items-center gap-4 py-4 text-lg font-medium text-ink">
                <span className="font-display text-coral">0{i + 1}</span>{n.label}
              </a>
            </li>
          ))}
          <li className="border-t border-border pb-4">
            <a href="#faq" onClick={() => setOpen(false)} className="flex items-center gap-4 py-4 text-lg font-medium text-ink">
              <span className="font-display text-coral">?</span>Questions
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
