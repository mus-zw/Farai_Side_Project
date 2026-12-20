import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CONTACT_EMAIL } from '../../utils/site';
import { reveal } from '../../utils/motion';

export const LINKEDIN_URL = 'https://linkedin.com/in/farai-musariri';
export const GITHUB_URL = 'https://github.com/mus-zw';

const CARDS = [
  { Icon: Mail, label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  { Icon: Linkedin, label: 'LinkedIn', value: 'farai-musariri', href: LINKEDIN_URL, external: true },
  { Icon: Github, label: 'GitHub', value: 'mus-zw', href: GITHUB_URL, external: true },
];

/** The closing contact block: a clear "I'm looking" line, one card per channel, and the full CV. */
export default function ContactCards() {
  const card = 'spotlight group flex items-center gap-4 rounded-2xl border border-hub-line bg-hub-surface/40 p-5 hover:border-hub-accent/50';
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8" data-testid="contact-cards">
      <div {...reveal(0, 'scale')} className="glass relative overflow-hidden rounded-3xl border border-hub-accent/30 bg-hub-surface/40 p-6 sm:p-10">
        <div aria-hidden="true" className="float-slow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-hub-accent/10 blur-3xl" />
        <SectionHeading eyebrow="Contact" title={<>Let&apos;s talk about your team</>}>
          I'm open to graduate and junior roles in software engineering, data analysis and ML/computer vision, in South Africa or remote. The quickest way to reach me is email.
        </SectionHeading>

        <div className="mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
          {CARDS.map(({ Icon, label, value, href, external }, i) => (
            <a key={label} href={href} {...reveal(i + 1)} className={card} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} data-testid={`contact-${label.toLowerCase()}`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hub-accent/30 bg-hub-accent/10">
                <Icon className="h-5 w-5 text-hub-accent" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wider text-hub-muted">{label}</span>
                <span className="block truncate text-sm font-semibold text-hub-fg group-hover:text-hub-accent">{value}</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-hub-subtle group-hover:text-hub-accent" aria-hidden="true" />
            </a>
          ))}
          <Link to="/about" {...reveal(4)} className={card} data-testid="contact-cv">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hub-accent/30 bg-hub-accent/10">
              <FileText className="h-5 w-5 text-hub-accent" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wider text-hub-muted">CV</span>
              <span className="block truncate text-sm font-semibold text-hub-fg group-hover:text-hub-accent">Full CV &amp; research</span>
            </span>
            <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-hub-subtle group-hover:text-hub-accent" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
