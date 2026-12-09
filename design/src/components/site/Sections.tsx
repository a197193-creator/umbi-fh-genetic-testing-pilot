import { useState } from 'react';
import { AlertCircle, ArrowDown, Check, ChevronDown, ExternalLink, MapPin, Phone, Mail, Users, User, Baby } from 'lucide-react';
import { useSite } from '@/content/Language';
import { contact, proposedFee, references } from '@/content/site';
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
  const { fhIntro: f, ui } = useSite();
  return (
    <section id="about" aria-labelledby="fh-intro" className="py-20 sm:py-28">
      <div className={wrap}>
        <SectionHeader id="fh-intro" eyebrow={ui.sectionEyebrows[0]} title={f.heading} />
        <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-6">
          {f.points.map((p, i) => (
            <li key={i} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <Reveal delay={i * 70} className="border-t-2 border-ink pt-5">
                <h3 className="mt-1 text-2xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 text-muted-foreground">{p.body}</p>
                {i === 0 && (
                  <p className="mt-3 text-muted-foreground">
                    {f.geneLead} <i className="font-medium">LDLR</i> {f.geneTail}
                  </p>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
        <InheritanceIllustration />
        <Reveal className="mt-10 rounded-2xl border border-card-border bg-card p-6 sm:p-8">
          <aside aria-labelledby="malaysia-study-title">
            <h3 id="malaysia-study-title" className="text-2xl font-semibold text-ink">{f.studyHeading}</h3>
            {f.study.map((paragraph) => <p key={paragraph} className="mt-3 text-muted-foreground">{paragraph}</p>)}
            <ReferenceLink reference={{ href: references.malaysia, label: f.studySource }} />
          </aside>
        </Reveal>
        <Reveal className="mt-14 rounded-2xl bg-primary p-7 text-paper sm:p-10">
          <p className="font-display text-xl leading-snug sm:text-2xl">{f.alongside}</p>
        </Reveal>
      </div>
    </section>
  );
}

function InheritanceIllustration() {
  const { inheritance } = useSite();
  return (
    <Reveal className="mt-14">
      <figure aria-labelledby="inheritance-title">
        <figcaption>
          <h3 id="inheritance-title" className="text-3xl font-semibold text-ink">{inheritance.heading}</h3>
          <p className="mt-2 text-sm font-semibold text-primary">{inheritance.review}</p>
        </figcaption>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {inheritance.patterns.map((pattern) => (
            <div key={pattern.title} className="rounded-2xl border border-card-border bg-card p-5 sm:p-7">
              <h4 className="text-xl font-semibold text-ink">{pattern.title}</h4>
              <p className="mt-3 text-muted-foreground">{pattern.parents}</p>
              <ArrowDown className="my-3 h-5 w-5 text-primary" aria-hidden />
              <p className="text-sm font-semibold text-primary">{inheritance.chance}</p>
              <ul className="mt-3 space-y-2">
                {pattern.outcomes.map(({ copies, chance, label }) => (
                  <li key={copies} className="grid grid-cols-[auto_auto_1fr] items-baseline gap-3 rounded-lg bg-secondary/60 px-3 py-2">
                    <span className="flex items-center gap-1" aria-hidden>
                      {[0, 1].map((copy) => (
                        <span key={copy} className={`h-2.5 w-2.5 rounded-full border border-primary ${copy < copies ? 'bg-primary' : 'bg-card'}`} />
                      ))}
                    </span>
                    <strong className="text-primary">{chance}</strong>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{inheritance.note}</p>
        <p className="mt-2 text-sm text-muted-foreground">{inheritance.severeNote}</p>
        <ReferenceLink reference={{ href: references.inheritance, label: inheritance.source }} />
      </figure>
    </Reveal>
  );
}

const audienceIcons = { adults: User, children: Baby, families: Users } as const;

export function WhoSection() {
  const { audiences: a, nav, ui } = useSite();
  return (
    <section id="who" aria-labelledby="who-title" className="bg-secondary/60 py-20 sm:py-28">
      <div className={wrap}>
        <SectionHeader id="who-title" eyebrow={ui.sectionEyebrows[1]} title={a.heading} lead={a.lead} />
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
                    <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-lg">
                      {g.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    {g.id === 'families' && <ReferenceLink reference={{ href: '#family', label: nav.family }} />}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-8">
          <aside data-testid="note-eligibility" className="rounded-2xl border-2 border-dashed border-coral/70 bg-background p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-ink"><AlertCircle className="h-5 w-5 text-coral" aria-hidden />{a.guidanceTitle}</h3>
            <p className="mt-2 text-muted-foreground">{a.guidance}</p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

export function FamilySection() {
  const { family, nav } = useSite();
  return (
    <section id="family" aria-labelledby="family-title" className="py-20 sm:py-28">
      <div className={wrap}>
        <SectionHeader id="family-title" eyebrow={nav.family} title={family.heading} lead={family.lead} />
        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {family.steps.map((step, index) => (
            <li key={index}>
              <Reveal delay={index * 70} className="flex h-full items-start gap-4 rounded-2xl border border-card-border bg-card p-6">
                <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary font-display text-lg text-paper">{index + 1}</span>
                <p>{step}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-6 rounded-2xl bg-secondary/60 p-6"><p>{family.followUp}</p></Reveal>
        <ReferenceLink reference={{ href: references.family, label: family.source }} />
      </div>
    </section>
  );
}

export function TestSection() {
  const { test: t, ui } = useSite();
  return (
    <section id="test" aria-labelledby="test-title" className="bg-secondary/60 py-20 sm:py-28">
      <div className={wrap}>
        <SectionHeader id="test-title" eyebrow={ui.sectionEyebrows[2]} title={t.heading} lead={t.lead} />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr_1fr]">
          {t.explainers.map((explanation, i) => (
            <Reveal key={i} delay={i * 80} className={`rounded-2xl p-7 ${i === 0 ? 'bg-ink text-paper' : 'border border-card-border bg-card'}`}>
              <h3 className={`text-2xl font-semibold ${i === 0 ? 'text-marigold' : 'text-ink'}`}>{explanation.title}</h3>
              <p className={`mt-3 ${i === 0 ? 'text-paper/85' : 'text-muted-foreground'}`}>{explanation.body}</p>
            </Reveal>
          ))}
        </div>
        <ReferenceLink reference={{ href: references.wes, label: t.source }} />
        <Reveal className="mt-12 rounded-2xl border-l-4 border-coral bg-card p-6 sm:p-8">
          <aside aria-labelledby="result-types-title">
            <h3 id="result-types-title" className="text-3xl font-semibold text-ink">{t.resultsHeading}</h3>
            <dl className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.results.map((result) => (
                <div key={result.title}>
                  <dt className="text-lg font-semibold text-primary">{result.title}</dt>
                  <dd className="mt-2 text-muted-foreground">{result.body}</dd>
                </div>
              ))}
            </dl>
            <ReferenceLink reference={{ href: references.variants, label: t.resultSource }} />
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

export function ExpectSection() {
  const { journey: j, fee: f, keyFacts, ui } = useSite();
  return (
    <section id="expect" aria-labelledby="expect-title" className="relative bg-ink py-20 text-paper sm:py-28">
      <span id="journey" className="absolute top-0" aria-hidden />
      <div className={wrap}>
        <SectionHeader id="expect-title" tone="dark" eyebrow={ui.sectionEyebrows[3]} title={j.heading} lead={j.lead} />
        <ol className="relative mt-14 space-y-4 before:absolute before:bottom-6 before:left-[1.65rem] before:top-6 before:w-px before:bg-paper/20 sm:before:left-[2.15rem]">
          {j.steps.map((s, i) => (
            <li key={i}>
              <Reveal delay={i * 70} className="relative flex gap-5 sm:gap-8">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-marigold bg-ink font-display text-xl text-marigold sm:h-[4.3rem] sm:w-[4.3rem] sm:text-2xl" aria-hidden>{i + 1}</span>
                <div data-testid={`step-${i + 1}`} className="flex-1 rounded-2xl bg-paper/[0.06] p-5 transition-colors duration-300 hover:bg-paper/[0.1] sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/60">{ui.step} {i + 1}</p>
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
              <span className="align-top text-2xl text-coral sm:text-3xl">{proposedFee.currency}</span>
              <span className="text-5xl min-[375px]:text-7xl sm:text-8xl">{proposedFee.amount}</span>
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
            {Object.values(keyFacts).map((k, i) => (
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
  const c = contact;
  const { enquire: e, meta, ui } = useSite();
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="relative py-20 sm:py-28">
      <span id="contact" className="absolute top-0" aria-hidden />
      <div className={wrap}>
        <SectionHeader id="enquire-title" eyebrow={ui.sectionEyebrows[4]} title={e.heading} lead={e.lead} />
        <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <EnquiryButton />
          <a href={c.websiteUrl} target="_blank" rel="noopener noreferrer" data-testid="link-umbi-website" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary px-7 py-[0.9rem] text-lg font-semibold text-primary transition-colors hover:bg-primary hover:text-paper">
            {e.websiteLabel}<ExternalLink className="h-5 w-5" aria-hidden /><span className="sr-only">({ui.newTab})</span>
          </a>
        </Reveal>
        <Reveal className="mt-12">
          <div id="contact-details" tabIndex={-1} className="relative grid overflow-hidden rounded-3xl border border-card-border bg-card md:grid-cols-3">
            <span id="enquiry-contact" className="absolute top-0" aria-hidden />
            <div className="p-7 sm:p-8">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><MapPin className="h-5 w-5 text-coral" aria-hidden />{e.address}</h3>
              <address className="mt-3 not-italic" data-testid="text-address">
                <span className="block">{meta.institute} (UMBI)</span>
                {c.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
            </div>
            <div className="border-t border-border p-7 sm:p-8 md:border-l md:border-t-0">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><Phone className="h-5 w-5 text-coral" aria-hidden />{e.phone}</h3>
              <a href={c.phoneHref} data-testid="link-phone" className="mt-3 inline-block font-display text-2xl text-primary underline decoration-accent decoration-2 underline-offset-4 hover:decoration-coral">{c.phoneDisplay}</a>
            </div>
            <div className="border-t border-border p-7 sm:p-8 md:border-l md:border-t-0">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><Mail className="h-5 w-5 text-coral" aria-hidden />{e.email}</h3>
              <a href={`mailto:${c.email}`} data-testid="link-email" className="mt-3 inline-block break-all text-lg text-primary underline">{c.email}</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection() {
  const { faq, ui } = useSite();
  const [open, setOpen] = useState<string | null>(faq.items[0].id);
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-secondary/60 py-20 sm:py-28">
      <div className={`${wrap} grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.7fr]`}>
        <div className="lg:sticky lg:top-28 lg:self-start"><SectionHeader id="faq-title" eyebrow={ui.sectionEyebrows[5]} title={faq.heading} /></div>
        <div className="divide-y divide-border rounded-2xl border border-card-border bg-card">
          {faq.items.map((q) => {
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
                    <div className="px-5 pb-6 sm:px-7" inert={!isOpen}>
                      <p className="text-muted-foreground">{q.answer}</p>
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

export function GlossarySection() {
  const { glossary, ui } = useSite();
  return (
    <section id="glossary" aria-labelledby="glossary-title" className="py-20 sm:py-28">
      <div className={wrap}>
        <SectionHeader id="glossary-title" eyebrow={ui.sectionEyebrows[6]} title={glossary.heading} />
        <dl className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {glossary.items.map(({ term, definition }, index) => (
            <div key={term}>
              <Reveal delay={index * 65} className="h-full rounded-2xl border border-card-border bg-card p-6">
                <dt className="font-display text-xl font-semibold text-ink">{term}</dt>
                <dd className="mt-2 text-muted-foreground">{definition}</dd>
              </Reveal>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function StatusSection() {
  const { status: s } = useSite();
  return (
    <section id="proposal" aria-labelledby="status-title" className="py-20 sm:py-24">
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
