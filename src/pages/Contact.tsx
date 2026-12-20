import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, CheckCircle2, Compass, FileText, Github, Globe2, Linkedin, Mail, MapPin, Send, Sparkles } from 'lucide-react';
import SectionHeading from '../components/hub/SectionHeading';
import { GITHUB_URL, LINKEDIN_URL } from '../components/hub/ContactCards';
import { CONTACT_EMAIL } from '../utils/site';
import { reveal, usePageMotion } from '../utils/motion';

interface ContactProps {
  onNotify: (type: 'success' | 'error' | 'info', message: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const rise = (ms: number) => ({ style: { '--d': `${ms}ms` } as React.CSSProperties });

const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const LOOKING_FOR = [
  { Icon: Briefcase, label: 'Roles', value: 'Graduate & junior: software engineering, data analysis, ML / computer vision' },
  { Icon: MapPin, label: 'Based in', value: 'Kempton Park & Makhanda, South Africa' },
  { Icon: Globe2, label: 'Work setup', value: 'On-site, hybrid or remote' },
  { Icon: Mail, label: 'Best way to reach me', value: 'Email' },
];

const CHANNELS = [
  { Icon: Mail, label: 'Email', value: CONTACT_EMAIL, note: 'Best for roles and project enquiries', href: `mailto:${CONTACT_EMAIL}`, external: false },
  { Icon: Linkedin, label: 'LinkedIn', value: 'farai-musariri', note: 'Career updates and messages', href: LINKEDIN_URL, external: true },
  { Icon: Github, label: 'GitHub', value: 'mus-zw', note: 'Code, including this site', href: GITHUB_URL, external: true },
];

/** Contact page, in the same visual language as Home and About. The form composes an email; nothing is sent from the page. */
export default function Contact({ onNotify }: ContactProps) {
  usePageMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = (): boolean => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please provide your full name.';
    else if (name.trim().length < 2) next.name = 'Name must be at least 2 characters.';
    if (!email.trim()) next.email = 'Please provide your email address.';
    else if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address (e.g. name@domain.com).';
    if (!message.trim()) next.message = 'Please provide a message or project overview.';
    else if (message.trim().length < 10) next.message = 'Message must be at least 10 characters long.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const clear = (field: keyof FormErrors) => errors[field] && setErrors((prev) => ({ ...prev, [field]: undefined }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      onNotify('error', 'Please resolve the highlighted form errors.');
      return;
    }
    // There is no mail backend: hand the message to the visitor's own email app so it is really
    // sent, and say so plainly. The form keeps its contents in case no email app opens.
    const subject = `Portfolio enquiry from ${name.trim()}`;
    const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsSuccess(true);
    setErrors({});
  };

  const field = (bad?: string) =>
    `min-h-[46px] w-full rounded-xl border bg-hub-bg/70 px-4 text-sm text-hub-fg placeholder:text-hub-subtle transition-colors focus:outline-none ${
      bad ? 'border-hub-danger focus:border-hub-danger' : 'border-hub-line-strong/60 focus:border-hub-accent'
    }`;

  return (
    <div className="space-y-20 pb-16 md:space-y-28">
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden" data-testid="contact-hero">
        <div aria-hidden="true" className="float-slow pointer-events-none absolute -top-40 left-1/3 -z-10 h-[420px] w-[640px] rounded-full bg-hub-accent/10 blur-3xl" />
        <div aria-hidden="true" className="float-slow pointer-events-none absolute -bottom-32 right-0 -z-10 h-72 w-72 rounded-full bg-hub-accent-2/10 blur-3xl [animation-delay:-3s]" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-4 pt-12 sm:px-6 md:pt-20 lg:grid-cols-12 lg:px-8">
          <div className="space-y-7 lg:col-span-7">
            <div className="glass relative hero-rise inline-flex items-center gap-2 rounded-full border border-hub-accent/30 bg-hub-surface/70 py-1.5 pl-3 pr-4 text-xs font-semibold text-hub-fg backdrop-blur" {...rise(0)}>
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#32FF00] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#32FF00]" />
              </span>
              Open to graduate &amp; junior roles
            </div>

            <div className="space-y-3">
              <p className="hero-rise font-mono text-xs font-semibold uppercase tracking-[0.25em] text-hub-accent sm:text-sm" {...rise(120)}>
                Get in touch
              </p>
              <h1 className="hero-rise text-balance font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-hub-fg sm:text-6xl lg:text-7xl" {...rise(220)}>
                Let&apos;s <span className="text-shimmer">talk</span>
                <span className="text-hub-accent">.</span>
              </h1>
            </div>

            <p className="hero-rise max-w-2xl text-lg leading-relaxed text-hub-muted sm:text-xl" {...rise(340)}>
              I'm looking for graduate and junior roles in software engineering, data analysis and ML/computer vision. If you're hiring, want to talk about my research, or have a computer vision problem in mind, email is the quickest way to reach me.
            </p>

            <div className="hero-rise flex flex-wrap items-center gap-3" {...rise(460)}>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn-lime btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-sm font-bold" data-testid="contact-hero-email">
                <Mail className="h-4 w-4" aria-hidden="true" /> Email me
              </a>
              <a href="#message" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-hub-line-strong bg-hub-surface/60 px-5 text-sm font-semibold text-hub-fg transition-all hover:-translate-y-0.5 hover:border-hub-fg">
                <Send className="h-4 w-4" aria-hidden="true" /> Write a message
              </a>
              <Link to="/about" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-hub-line-strong bg-hub-surface/60 px-5 text-sm font-semibold text-hub-fg transition-all hover:-translate-y-0.5 hover:border-hub-fg">
                <FileText className="h-4 w-4" aria-hidden="true" /> Full CV
              </Link>
            </div>
          </div>

          <div className="hero-rise lg:col-span-5" {...rise(400)}>
            <aside className="glass relative float-slow rounded-2xl border border-hub-line bg-hub-surface/70 p-6 shadow-2xl backdrop-blur lime-glow" aria-label="What I'm looking for">
              <div className="flex items-center gap-2 pb-4 text-xs font-semibold text-hub-fg">
                <Sparkles className="h-4 w-4 text-hub-accent" aria-hidden="true" /> What I'm looking for
              </div>
              <dl className="space-y-4">
                {LOOKING_FOR.map(({ Icon, label, value }) => (
                  <div key={label} className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-hub-accent/30 bg-hub-accent/10">
                      <Icon className="h-4 w-4 text-hub-accent" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-hub-subtle">{label}</dt>
                      <dd className="text-sm font-semibold text-hub-fg">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Channels + message form */}
      <section id="message" className="mx-auto max-w-7xl scroll-mt-24 space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Reach me" title="Pick whatever suits you">
          Direct links if you'd rather use your own app, or write a message here and it opens in your email, ready to send.
        </SectionHeading>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {CHANNELS.map(({ Icon, label, value, note, href, external }, i) => (
              <a
                key={label}
                href={href}
                {...reveal(i)}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="spotlight group flex items-center gap-4 rounded-2xl border border-hub-line bg-hub-surface/40 p-5 hover:border-hub-accent/50"
                data-testid={`contact-page-${label.toLowerCase()}`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-hub-accent/30 bg-hub-accent/10 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5 text-hub-accent" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-hub-muted">{label}</span>
                  <span className="block truncate text-sm font-semibold text-hub-fg group-hover:text-hub-accent">{value}</span>
                  <span className="block text-xs text-hub-subtle">{note}</span>
                </span>
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-hub-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-hub-accent" aria-hidden="true" />
              </a>
            ))}
            <Link to="/about" {...reveal(3)} className="spotlight group flex items-center gap-4 rounded-2xl border border-hub-line bg-hub-surface/40 p-5 hover:border-hub-accent/50" data-testid="contact-page-cv">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-hub-accent/30 bg-hub-accent/10 transition-transform duration-300 group-hover:scale-110">
                <Compass className="h-5 w-5 text-hub-accent" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wider text-hub-muted">Full CV</span>
                <span className="block text-sm font-semibold text-hub-fg group-hover:text-hub-accent">Research, experience &amp; skills</span>
                <span className="block text-xs text-hub-subtle">On the About page</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-hub-subtle group-hover:text-hub-accent" aria-hidden="true" />
            </Link>
          </div>

          <div {...reveal(1, 'scale')} className="glass relative overflow-hidden rounded-3xl border border-hub-accent/30 bg-hub-surface/50 p-6 sm:p-8 lg:col-span-7" data-testid="contact-form-card">
            <div aria-hidden="true" className="float-slow pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-hub-accent/10 blur-3xl" />
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-hub-fg">
              <Send className="h-5 w-5 text-hub-accent" aria-hidden="true" /> Send a message
            </h3>
            <p className="mt-1 text-sm text-hub-subtle">This opens a pre-filled email in your own mail app; nothing is sent from this page.</p>

            {isSuccess && (
              <div role="status" className="mt-5 flex items-start gap-3 rounded-xl border border-hub-accent/40 bg-hub-accent/10 p-4 text-sm text-hub-fg" data-testid="contact-success">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-hub-accent" aria-hidden="true" />
                <p>
                  Your email app should have opened with the message ready to send. If it didn't, write to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-hub-accent underline-offset-2 hover:underline">{CONTACT_EMAIL}</a>.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-hub-muted">
                  Full name <span className="text-hub-accent">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  maxLength={80}
                  onChange={(e) => {
                    setName(e.target.value);
                    clear('name');
                  }}
                  placeholder="e.g. Jane Smith"
                  className={field(errors.name)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  required
                />
                {errors.name && <p id="contact-name-error" className="text-xs text-hub-danger">{errors.name}</p>}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-hub-muted">
                  Email <span className="text-hub-accent">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  maxLength={120}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clear('email');
                  }}
                  placeholder="name@company.com"
                  className={field(errors.email)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  required
                />
                {errors.email && <p id="contact-email-error" className="text-xs text-hub-danger">{errors.email}</p>}
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-hub-muted">
                  Message <span className="text-hub-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={6}
                  value={message}
                  maxLength={2000}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clear('message');
                  }}
                  placeholder="The role, project or question you have in mind."
                  className={`${field(errors.message)} min-h-[150px] py-3`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  required
                />
                <div className="flex justify-between gap-3">
                  {errors.message ? <p id="contact-message-error" className="text-xs text-hub-danger">{errors.message}</p> : <span />}
                  <span className="font-mono text-[11px] text-hub-subtle">{message.length}/2000</span>
                </div>
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-lime btn-shine inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-bold sm:w-auto" data-testid="contact-submit">
                  <Send className="h-4 w-4" aria-hidden="true" /> Open in my email app
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
