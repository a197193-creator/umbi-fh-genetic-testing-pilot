import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Info, Mail } from 'lucide-react';
import { useSite } from '@/content/Language';
import { contact } from '@/content/site';

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeader({ id, eyebrow, title, lead, tone = 'light' }: { id: string; eyebrow: string; title: string; lead?: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <Reveal className="max-w-3xl">
      <p className={`flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] ${dark ? 'text-marigold' : 'text-primary'}`}>
        <span className={`h-px w-8 ${dark ? 'bg-marigold/60' : 'bg-primary/40'}`} aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className={`mt-4 text-[2.15rem] leading-[1.08] font-semibold [overflow-wrap:anywhere] sm:text-5xl ${dark ? 'text-paper' : 'text-ink'}`}>{title}</h2>
      {lead && <p className={`mt-5 text-lg sm:text-xl ${dark ? 'text-paper/80' : 'text-muted-foreground'}`}>{lead}</p>}
    </Reveal>
  );
}

export function ApprovalBadge({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const { approvalStatus } = useSite();
  const dark = tone === 'dark';
  return (
    <p
      data-testid="status-approval"
      className={`inline-flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[0.95rem] font-semibold leading-snug ${
        dark ? 'border-marigold/50 bg-marigold/10 text-marigold' : 'border-accent/70 bg-secondary text-ink'
      } ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>{approvalStatus}</span>
    </p>
  );
}

export function EnquiryButton() {
  const { enquire } = useSite();
  const href = `mailto:${contact.email}?subject=${encodeURIComponent(enquire.emailSubject)}`;
  return (
    <a href={href} data-testid="button-send-enquiry" className="inline-flex items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-4 text-lg font-semibold text-accent-foreground shadow-lg transition-transform duration-200 hover:-translate-y-0.5">
      <Mail className="h-5 w-5 shrink-0" aria-hidden />
      {enquire.buttonLabel}
    </a>
  );
}
