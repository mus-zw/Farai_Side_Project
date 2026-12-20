import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CONTACT_EMAIL } from '../../utils/site';

export const LINKEDIN_URL = 'https://linkedin.com/in/farai-musariri';
export const GITHUB_URL = 'https://github.com/mus-zw';

const CARDS = [
  { Icon: Mail, label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  { Icon: Linkedin, label: 'LinkedIn', value: 'farai-musariri', href: LINKEDIN_URL, external: true },
  { Icon: Github, label: 'GitHub', value: 'mus-zw', href: GITHUB_URL, external: true },
];

/** The closing contact block: a clear "I'm looking" line, one card per channel, and the full CV. */
export default function ContactCards() {
  const card = 'group flex items-center gap-4 rounded-2xl border border-[#16213E] bg-[#16213E]/40 p-5 transition-colors hover:border-[#32FF00]/50';
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8" data-testid="contact-cards">
      <div className="relative overflow-hidden rounded-3xl border border-[#32FF00]/30 bg-[#16213E]/40 p-6 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#32FF00]/10 blur-3xl" />
        <SectionHeading eyebrow="Contact" title={<>Let&apos;s talk about your team</>}>
          I'm open to graduate and junior roles in software engineering, data analysis and ML/computer vision, in South Africa or remote. The quickest way to reach me is email.
        </SectionHeading>

        <div className="mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
          {CARDS.map(({ Icon, label, value, href, external }) => (
            <a key={label} href={href} className={card} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} data-testid={`contact-${label.toLowerCase()}`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#32FF00]/30 bg-[#32FF00]/10">
                <Icon className="h-5 w-5 text-[#32FF00]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#CCCCCC]">{label}</span>
                <span className="block truncate text-sm font-semibold text-white group-hover:text-[#32FF00]">{value}</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-slate-500 group-hover:text-[#32FF00]" aria-hidden="true" />
            </a>
          ))}
          <Link to="/about" className={card} data-testid="contact-cv">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#32FF00]/30 bg-[#32FF00]/10">
              <FileText className="h-5 w-5 text-[#32FF00]" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#CCCCCC]">CV</span>
              <span className="block truncate text-sm font-semibold text-white group-hover:text-[#32FF00]">Full CV &amp; research</span>
            </span>
            <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-slate-500 group-hover:text-[#32FF00]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
