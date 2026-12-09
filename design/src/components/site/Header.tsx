import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage, useSite } from '@/content/Language';
import { additionalNavigation, mainNavigation, type Language } from '@/content/site';

const languageOptions: { id: Language; label: string }[] = [
  { id: 'ms', label: 'Bahasa Melayu' },
  { id: 'en', label: 'English' },
];

export function Wordmark({ light = false }: { light?: boolean }) {
  const { ui } = useSite();
  return (
    <span className="flex items-center gap-2.5">
      <span className={`grid h-9 w-9 place-items-center rounded-lg font-display text-sm font-bold ${light ? 'bg-marigold text-ink' : 'bg-primary text-paper'}`} aria-hidden>
        FH
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-semibold ${light ? 'text-paper' : 'text-ink'}`}>UMBI</span>
        <span className={`text-[0.7rem] font-medium uppercase tracking-[0.14em] ${light ? 'text-paper/70' : 'text-muted-foreground'}`}>{ui.pilot}</span>
      </span>
    </span>
  );
}

export function Header() {
  const { language, setLanguage } = useLanguage();
  const { meta, nav, ui } = useSite();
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
    mainNavigation.forEach((id) => {
      const section = document.getElementById(id);
      if (section) io.observe(section);
    });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled ? 'border-border bg-background/92 backdrop-blur-md' : 'border-transparent bg-background'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">{ui.skip}</a>
      <nav aria-label={ui.mainNav} className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-8">
        <a href="#top" data-testid="link-home" aria-label={`${meta.lab}, ${ui.backToTop}`} className="flex shrink-0 items-center gap-2.5">
          <span className="relative aspect-[4/5] h-[3.75rem] shrink-0 overflow-hidden rounded-md sm:h-[4.25rem]">
            <img
              src="./design-assets/umbi-pdl-logo.jpg"
              alt={meta.lab}
              width="1376"
              height="768"
              className="absolute left-1/2 top-1/2 h-[140%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
            />
          </span>
          <span className="hidden max-w-24 text-[0.7rem] font-medium uppercase leading-tight tracking-[0.14em] text-muted-foreground min-[430px]:inline lg:hidden xl:inline">{ui.pilot}</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {mainNavigation.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                data-testid={`link-nav-${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors ${active === id ? 'bg-primary text-paper' : 'text-ink hover:bg-secondary'}`}
              >
                {nav[id]}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 sm:gap-3">
          <div role="group" aria-label={ui.language} className="flex shrink-0 gap-0.5 rounded-full border border-border bg-card p-0.5">
            {languageOptions.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                lang={id}
                aria-pressed={language === id}
                onClick={() => setLanguage(id)}
                className={`min-h-10 whitespace-nowrap rounded-full px-2 text-xs font-semibold sm:px-3 sm:text-sm ${language === id ? 'bg-primary text-paper' : 'text-ink hover:bg-secondary'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={ui.menu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            data-testid="button-menu"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-3 text-sm font-semibold text-ink sm:px-4 lg:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
            <span className="hidden min-[430px]:inline">{ui.menu}</span>
          </button>
        </div>
      </nav>
      <div id="mobile-nav" inert={!open} className={`grid transition-[grid-template-rows] duration-300 lg:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <ul className="overflow-hidden px-5 sm:px-8">
          {[...mainNavigation, ...additionalNavigation].map((id) => (
            <li key={id} className="border-t border-border first:border-t-0">
              <a href={`#${id}`} onClick={() => setOpen(false)} data-testid={`link-mobile-nav-${id}`} className="flex items-center gap-4 py-4 text-lg font-medium text-ink">
                {nav[id]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
