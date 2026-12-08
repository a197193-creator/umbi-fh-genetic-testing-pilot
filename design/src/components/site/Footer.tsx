import { site } from '@/content/site';
import { Wordmark } from './Header';

export function Footer() {
  const c = site.contact;
  return (
    <footer className="bg-ink pb-10 pt-14 text-paper">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark light />
            <p className="mt-4 text-paper/75">{site.meta.institute}, {site.meta.university}</p>
            <p className="mt-4 font-semibold text-marigold">{site.approvalStatus}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-2">
              {site.nav.map((n) => (
                <li key={n.id}><a href={`#${n.id}`} className="text-paper/80 hover:text-marigold">{n.label}</a></li>
              ))}
              <li><a href="#faq" className="text-paper/80 hover:text-marigold">Frequently asked questions</a></li>
            </ul>
          </nav>
          <div className="space-y-2 text-paper/80">
            <a href={c.phoneHref} className="block hover:text-marigold">{c.phoneDisplay}</a>
            <a href={c.websiteUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-marigold">ukm.my/umbi<span className="sr-only"> (opens in a new tab)</span></a>
            {c.email ? (
              <a href={`mailto:${c.email}`} className="block break-all hover:text-marigold">{c.email}</a>
            ) : <p>{c.emailPlaceholder}</p>}
          </div>
        </div>
        <p className="mt-12 border-t border-paper/15 pt-6 text-sm text-paper/65">{site.footer.note} {site.status.disclaimer}</p>
      </div>
    </footer>
  );
}
