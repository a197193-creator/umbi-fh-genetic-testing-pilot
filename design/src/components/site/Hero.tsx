import { ArrowDown } from 'lucide-react';
import { useSite } from '@/content/Language';
import { proposedFee } from '@/content/site';
import { ApprovalBadge } from './primitives';

function Helix() {
  const rungs = Array.from({ length: 24 });
  return (
    <svg viewBox="0 0 200 960" className="helix-drift h-[200%] w-full" aria-hidden>
      {[0, 1].map((rep) => (
        <g key={rep} transform={`translate(0 ${rep * 480})`}>
          {rungs.map((_, i) => {
            const y = i * 20 + 10;
            const s = Math.sin((i / 24) * Math.PI * 4);
            const x1 = 100 - s * 70;
            const x2 = 100 + s * 70;
            return (
              <g key={i}>
                <line x1={x1} y1={y} x2={x2} y2={y} stroke="hsl(var(--paper))" strokeOpacity={0.18} strokeWidth={2} />
                <circle cx={x1} cy={y} r={5} fill="hsl(var(--marigold))" />
                <circle cx={x2} cy={y} r={5} fill="hsl(var(--coral))" />
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export function Hero() {
  const site = useSite();
  const h = site.hero;
  const { turnaround, pilotEnd } = site.keyFacts;
  const overview = [
    { label: site.fee.heading, value: proposedFee.currency + ' ' + proposedFee.amount },
    turnaround,
    pilotEnd,
  ];
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink text-paper">
      <span id="home" className="absolute top-0" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-[-3rem] w-40 opacity-50 sm:right-6 sm:w-56 md:opacity-90 lg:right-20 lg:w-72" aria-hidden>
        <Helix />
      </div>
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-primary/60 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <ApprovalBadge tone="dark" className="max-w-xl animate-in fade-in slide-in-from-bottom-2 duration-700" />
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-paper/70 animate-in fade-in duration-700">{h.eyebrow}</p>
        <h1 id="hero-title" className="mt-4 max-w-3xl text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-7xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {h.titleStart} <em className="font-normal italic text-marigold">{h.titleEnd}</em>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-paper/85 sm:text-xl animate-in fade-in duration-1000">{h.lead}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#who" data-testid="button-hero-who" className="inline-flex items-center justify-center gap-2 rounded-full bg-marigold px-7 py-4 text-lg font-semibold text-ink transition-transform hover:-translate-y-0.5">
            {h.primaryCta}<ArrowDown className="h-5 w-5" aria-hidden />
          </a>
          <a href="#enquire" data-testid="button-hero-enquire" className="inline-flex items-center justify-center rounded-full border border-paper/35 px-7 py-4 text-lg font-semibold text-paper transition-colors hover:bg-paper/10">
            {h.secondaryCta}
          </a>
        </div>
        <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3 border-t border-paper/20 pt-6">
          {overview.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs uppercase tracking-[0.12em] text-paper/65">{label}</dt>
              <dd className="mt-1 font-display text-xl text-paper sm:text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-paper/65">{h.terms}</p>
      </div>
    </section>
  );
}
