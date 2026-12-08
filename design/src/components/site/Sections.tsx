import { useState } from 'react';
import { AlertCircle, ArrowRight, Check, ChevronDown, ExternalLink, MapPin, Phone, Mail, Users, User, Baby } from 'lucide-react';
import { site } from '@/content/site';
import { ApprovalBadge, EnquiryButton, Reveal, SectionHeader } from './primitives';

const wrap = 'mx-auto max-w-6xl px-5 sm:px-8';

function ReferenceLink({ reference }: { reference: { href: string; label: string } }) {
  return (
    <a href={reference.href} className="mt-2 inline-block text-sm text-primary underline decoration-primary/40 underline-offset-4">
      {reference.label}
    </a>
  );
}

export function FhIntro() {
  const f = site.fhIntro;
  return (
    <section id="about" aria-labelledby="fh-intro" className="py-20 sm:py-28">
      <div className={wrap}>
        <SectionHeader eyebrow="The basics" title={f.heading} />
        <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-6">
          {f.points.map((p, i) => (
            <li key={p.title} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <Reveal delay={i * 70} className="border-t-2 border-ink pt-5">
                <p className="font-display text-coral">0{i + 1}</p>
                <h3 className="mt-1 text-2xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 text-muted-foreground">{p.body}</p>
                {p.reference && <ReferenceLink reference={p.reference} />}
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-10 max-w-3xl text-muted-foreground">
          <p>{f.prevalence}</p>
          <ReferenceLink reference={site.references.malaysia} />
        </Reveal>
        <Reveal className="mt-14 rounded-2xl bg-primary p-7 text-paper sm:p-10">
          <p className="font-display text-xl leading-snug sm:text-2xl">{f.alongside}</p>
        </Reveal>
      </div>
    </section>
  );
}

const audienceIcons = { adults: User, children: Baby, families: Users } as const;

export function WhoSection() {
  const a = site.audiences;
  return (
    <section id="who" aria-labelledby="who-title" className="bg-secondary/60 py-20 sm:py-28">
      <div className={wrap}>
        <div id="who-title"><SectionHeader index="01" eyebrow="Who should consider the test" title={a.heading} lead={a.lead} /></div>
        <div className="mt-12 space-y-5">
          {a.groups.map((g, i) => {
            const Icon = audienceIcons[g.id as keyof typeof audienceIcons] ?? User;
            return (
              <Reveal key={g.id} delay={i * 80}>
                <article data-testid={`card-audience-${g.id}`} className="group grid gap-5 rounded-2xl border border-card-border bg-card p-6 transition-shadow duration-300 hover:shadow-lg sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-9">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-marigold transition-transform duration-300 group-hover:rotate-[-8deg]" aria-hidden>
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-ink sm:text-3xl">{g.title}</h3>
                    {g.body && <p className="mt-3 max-w-3xl text-lg">{g.body}</p>}
                    {g.criteria && (
                      <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-lg">
                        {g.criteria.map((criterion) => <li key={criterion}>{criterion}</li>)}
                      </ul>
                    )}
                    {g.note && (
                      <p className="mt-4 inline-flex items-start gap-2 rounded-lg border border-dashed border-coral/60 bg-coral/10 px-4 py-2.5 text-[0.95rem] font-medium text-ink">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" aria-hidden />{g.note}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-8">
          <aside data-testid="note-eligibility" className="rounded-2xl border-2 border-dashed border-coral/70 bg-background p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-ink"><AlertCircle className="h-5 w-5 text-coral" aria-hidden />{a.criteriaNote.title}</h3>
            <p className="mt-2 text-muted-foreground">{a.criteriaNote.body}</p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-4">
              <span className="text-sm">Clinical background</span>
              <ReferenceLink reference={site.references.paediatric} />
              <ReferenceLink reference={site.references.genetics} />
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

export function TestSection() {
  const t = site.test;
  return (
    <section id="test" aria-labelledby="test-title" className="py-20 sm:py-28">
      <div className={wrap}>
        <div id="test-title"><SectionHeader index="02" eyebrow="What does the test include" title={t.heading} lead={t.lead} /></div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr_1fr]">
          {t.wesExplainers.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className={`rounded-2xl p-7 ${i === 0 ? 'bg-ink text-paper' : 'border border-card-border bg-card'}`}>
              <h3 className={`text-2xl font-semibold ${i === 0 ? 'text-marigold' : 'text-ink'}`}>{w.title}</h3>
              <p className={`mt-3 ${i === 0 ? 'text-paper/85' : 'text-muted-foreground'}`}>{w.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">The proposed testing process</h3>
        </Reveal>
        <ol className="mt-6 grid gap-3 md:grid-cols-5 md:gap-0" aria-label="Testing process">
          {t.pipeline.map((p, i) => (
            <li key={p.label} className="relative">
              <Reveal delay={i * 110} className="flex h-full items-center gap-4 rounded-2xl border border-card-border bg-card p-5 md:mx-1.5 md:flex-col md:items-start md:gap-6 md:p-6">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-lg font-semibold ${i === t.pipeline.length - 1 ? 'bg-marigold text-ink' : 'bg-primary text-paper'}`}>{i + 1}</span>
                <div>
                  <p className="font-display text-lg font-semibold uppercase leading-tight tracking-wide text-ink">{p.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{p.caption}</p>
                </div>
              </Reveal>
              {i < t.pipeline.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-background text-coral md:block" aria-hidden />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h3 className="text-3xl font-semibold text-ink">{t.approachHeading}</h3>
            <ul className="mt-6 space-y-4">
              {t.approach.map((a) => (
                <li key={a} className="flex gap-3 text-lg"><Check className="mt-1.5 h-5 w-5 shrink-0 text-primary" aria-hidden />{a}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="self-start rounded-2xl border-l-4 border-coral bg-coral/10 p-7">
            <h3 className="text-xl font-semibold text-ink">What a result can tell you</h3>
            <p className="mt-3 text-lg">{t.yield}</p>
            <p className="mt-3 text-lg">{t.limitation}</p>
            <ReferenceLink reference={site.references.genetics} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ExpectSection() {
  const j = site.journey;
  const f = site.fee;
  return (
    <section id="expect" aria-labelledby="expect-title" className="relative bg-ink py-20 text-paper sm:py-28">
      <span id="journey" className="absolute top-0" aria-hidden />
      <div className={wrap}>
        <div id="expect-title"><SectionHeader tone="dark" index="03" eyebrow="What can I expect" title={j.heading} lead={j.lead} /></div>
        <ol className="relative mt-14 space-y-4 before:absolute before:bottom-6 before:left-[1.65rem] before:top-6 before:w-px before:bg-paper/20 sm:before:left-[2.15rem]">
          {j.steps.map((s, i) => (
            <li key={s.number}>
              <Reveal delay={i * 70} className="relative flex gap-5 sm:gap-8">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-marigold bg-ink font-display text-xl text-marigold sm:h-[4.3rem] sm:w-[4.3rem] sm:text-2xl">{s.number}</span>
                <div data-testid={`step-${s.number}`} className="flex-1 rounded-2xl bg-paper/[0.06] p-5 transition-colors duration-300 hover:bg-paper/[0.1] sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/60">Step {s.number}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-paper/80">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="rounded-3xl bg-paper p-7 text-ink sm:p-10">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">{f.heading}</h3>
            <p id="pilot" data-testid="text-fee" className="mt-3 font-display font-semibold leading-none">
              <span className="align-top text-2xl text-coral sm:text-3xl">{f.currency}</span>
              <span className="text-7xl sm:text-8xl">{f.amount}</span>
            </p>
            <ApprovalBadge className="mt-6" />
            <h4 className="mt-8 font-semibold">{f.inclusionsHeading}</h4>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {f.inclusions.map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 rounded-full bg-primary p-0.5 text-paper" aria-hidden />{x}</li>
              ))}
            </ul>
            <p className="mt-7 border-t border-border pt-5 text-[0.95rem] text-muted-foreground">{f.approvalNote}</p>
          </Reveal>
          <div className="grid gap-4">
            {Object.values(site.keyFacts).map((k, i) => (
              <Reveal key={k.label} delay={i * 90} className="rounded-2xl border border-paper/20 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marigold">{k.label}</p>
                <p className="mt-2 font-display text-3xl">{k.value}</p>
                <p className="mt-2 text-paper/75">{k.caveat}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EnquireSection() {
  const c = site.contact;
  const e = site.enquire;
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="relative py-20 sm:py-28">
      <span id="contact" className="absolute top-0" aria-hidden />
      <div className={wrap}>
        <div id="enquire-title"><SectionHeader index="04" eyebrow="How can I enquire" title={e.heading} lead={e.lead} /></div>
        <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <EnquiryButton />
          <a href={c.websiteUrl} target="_blank" rel="noopener noreferrer" data-testid="link-umbi-website" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary px-7 py-[0.9rem] text-lg font-semibold text-primary transition-colors hover:bg-primary hover:text-paper">
            {c.websiteLabel}<ExternalLink className="h-5 w-5" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
          </a>
        </Reveal>
        {!c.email && (
          <p id="enquiry-pending-note" className="mt-4 max-w-2xl text-[0.95rem] text-muted-foreground">{c.emailPendingNote}</p>
        )}
        <Reveal className="mt-12">
          <div id="contact-details" tabIndex={-1} className="relative grid overflow-hidden rounded-3xl border border-card-border bg-card md:grid-cols-3">
            <span id="enquiry-contact" className="absolute top-0" aria-hidden />
            <div className="p-7 sm:p-8">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><MapPin className="h-5 w-5 text-coral" aria-hidden />Address</h3>
              <address className="mt-3 not-italic" data-testid="text-address">
                {c.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
            </div>
            <div className="border-t border-border p-7 sm:p-8 md:border-l md:border-t-0">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><Phone className="h-5 w-5 text-coral" aria-hidden />Telephone</h3>
              <a href={c.phoneHref} data-testid="link-phone" className="mt-3 inline-block font-display text-2xl text-primary underline decoration-accent decoration-2 underline-offset-4 hover:decoration-coral">{c.phoneDisplay}</a>
            </div>
            <div className="border-t border-border p-7 sm:p-8 md:border-l md:border-t-0">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><Mail className="h-5 w-5 text-coral" aria-hidden />Email</h3>
              {c.email ? (
                <a href={`mailto:${c.email}`} data-testid="link-email" className="mt-3 inline-block break-all text-lg text-primary underline">{c.email}</a>
              ) : (
                <p data-testid="text-email-pending" className="mt-3 font-mono text-[0.95rem] font-semibold text-coral">{c.emailPlaceholder}</p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [open, setOpen] = useState<string | null>(site.faq.items[0].id);
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-secondary/60 py-20 sm:py-28">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.7fr]`}>
        <div id="faq-title" className="lg:sticky lg:top-28 lg:self-start"><SectionHeader eyebrow="Questions" title={site.faq.heading} /></div>
        <div className="divide-y divide-border rounded-2xl border border-card-border bg-card">
          {site.faq.items.map((q, i) => {
            const isOpen = open === q.id;
            return (
              <div key={q.id}>
                <h3 className="font-sans">
                  <button
                    type="button"
                    id={`faq-btn-${q.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${q.id}`}
                    onClick={() => setOpen(isOpen ? null : q.id)}
                    data-testid={`button-faq-${q.id}`}
                    className="flex w-full items-start gap-4 px-5 py-5 text-left text-lg font-semibold text-ink transition-colors hover:bg-secondary/50 sm:px-7"
                  >
                    <span className="font-display font-normal text-coral">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1">{q.question}</span>
                    <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${q.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${q.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-6 pl-[3.6rem] sm:px-7 sm:pl-[4.1rem]" inert={!isOpen}>
                      {q.answer.map((p) => <p key={p} className="text-muted-foreground">{p}</p>)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function StatusSection() {
  const s = site.status;
  return (
    <section aria-labelledby="status-title" className="py-20 sm:py-24">
      <div className={`${wrap} grid gap-6 md:grid-cols-2`}>
        <Reveal className="rounded-2xl border-2 border-accent bg-card p-7 sm:p-9">
          <h2 id="status-title" className="text-3xl font-semibold text-ink">{s.heading}</h2>
          <ApprovalBadge className="mt-5" />
          {s.body.map((p) => <p key={p} className="mt-4">{p}</p>)}
        </Reveal>
        <Reveal delay={100} className="rounded-2xl bg-muted p-7 sm:p-9">
          <h2 className="text-3xl font-semibold text-ink">{s.disclaimerHeading}</h2>
          <p className="mt-5" data-testid="text-disclaimer">{s.disclaimer}</p>
        </Reveal>
      </div>
    </section>
  );
}
