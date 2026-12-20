import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, Mail, MapPin, Sparkles, ArrowRight, Compass } from 'lucide-react';
import SkillsSection from '../components/SkillsSection';
import { usePageMotion } from '../utils/motion';
import { EDUCATION as educationHistory, EXPERIENCE as workExperience } from '../data/cv';

export default function About() {
  usePageMotion();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* 1. Header & Executive Summary */}
      <section className="space-y-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-hub-accent/40 bg-hub-surface/80 px-3.5 py-1 text-xs font-semibold text-hub-accent">
          <span className="h-2 w-2 rounded-full bg-[#32FF00] shadow-[0_0_8px_#32FF00]" />
          <span>Curriculum Vitae & Research Profile</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-hub-fg">
          Farai B Musariri
        </h1>

        <p className="text-xl sm:text-2xl font-medium text-hub-accent">
          Computer Vision Researcher & Developer
        </p>

        {/* Authentic Summary */}
        <div className="rounded-2xl border-l-4 border-t border-b border-r border-hub-accent bg-hub-surface/60 p-6 sm:p-8 space-y-4 shadow-xl lime-glow">
          <p className="text-base sm:text-lg text-hub-fg leading-relaxed font-normal">
            "I'm a full-time MSc Computer Science student at Rhodes University, researching how penguin detectors trained on some camera sites hold up at sites they have never seen. My background spans computer science and information systems, and I build full-stack web apps alongside my research. I'm open to graduate and junior roles in software engineering, data and ML/computer vision."
          </p>
          <div className="flex flex-wrap gap-y-2 gap-x-6 text-xs text-hub-muted pt-2 border-t border-hub-line">
            <span className="flex items-center gap-1.5 text-hub-fg">
              <MapPin className="h-4 w-4 text-hub-accent" />
              Kempton Park & Grahamstown, South Africa
            </span>
            <span className="flex items-center gap-1.5 text-hub-fg">
              <GraduationCap className="h-4 w-4 text-hub-accent" />
              Rhodes University
            </span>
            <a
              href="mailto:fbmfari@gmail.com"
              className="flex items-center gap-1.5 text-hub-fg hover:text-hub-accent transition-colors"
            >
              <Mail className="h-4 w-4 text-hub-accent" />
              <span>fbmfari@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Research Publications */}
      <section id="research" className="space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-hub-line pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-hub-accent">
              Academic Contributions
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-hub-fg mt-1">
              Peer-Reviewed Research
            </h2>
          </div>
          <span className="text-xs font-mono text-hub-accent bg-hub-accent/10 px-3 py-1 rounded-full border border-hub-accent/30 w-fit">
            SATNAC 2026 · SACAIR 2026
          </span>
        </div>

        <div className="rounded-2xl border-l-4 border-hub-accent border-t border-b border-r border-hub-line bg-hub-surface/50 p-6 sm:p-8 space-y-6 lime-border-hover">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-semibold text-hub-accent uppercase tracking-wider">
                Conference Papers · 2026 · Accepted
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-hub-fg mt-1">
                "NMS vs End-to-End Decoding for Small-Object Detection in Aerial Imagery"
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="rounded-lg bg-hub-bg border border-hub-accent/40 px-3 py-1.5 text-xs font-mono text-hub-accent">
                SATNAC 2026
              </span>
              <span className="rounded-lg bg-hub-bg border border-hub-accent/40 px-3 py-1.5 text-xs font-mono text-hub-accent">
                SACAIR 2026
              </span>
            </div>
          </div>

          <div className="space-y-3 text-sm text-hub-muted leading-relaxed">
            <p>
              <strong className="text-hub-fg">Problem Statement:</strong> Automated census and counting of endangered African penguins (<em>Spheniscus demersus</em>) in dense aerial drone surveys across natural coastal colonies.
            </p>
            <p>
              <strong className="text-hub-fg">Investigation:</strong> Compared conventional anchor-based and anchor-free one-stage detectors relying on Non-Maximum Suppression (NMS) against transformer-style end-to-end set prediction decoding (RF-DETR) under extreme cluster density, overlapping bounds, and small target footprints (~20 pixels).
            </p>
            <p>
              <strong className="text-hub-fg">Status:</strong> Accepted at SATNAC 2026 and SACAIR 2026. This work uses a separate dataset from my MSc thesis, described below.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono">
            {['African Penguin Monitoring', 'NMS vs End-to-End', 'Aerial UAV Imagery', 'YOLOv8', 'RF-DETR', 'Small Object Recall'].map((tag) => (
              <span key={tag} className="rounded-md border border-hub-line bg-hub-bg px-2.5 py-1 text-hub-muted">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Project Spotlight */}
      <section id="project" className="space-y-6 scroll-mt-24">
        <div className="border-b border-hub-line pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-hub-accent">
            Current MSc Thesis · Supervised by Prof. Dane Brown
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-hub-fg mt-1">
            Penguin Counting at Unseen Camera Sites
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 rounded-2xl border-l-4 border-hub-accent border-t border-b border-r border-hub-line bg-hub-surface/50 p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-hub-fg">
                Cross-site generalisation of penguin detection and counting
              </h3>
              <p className="text-sm text-hub-muted leading-relaxed">
                Penguin Watch has fixed cameras at colonies across Antarctica. A detector trained on some of those cameras usually works well there, but counts get worse at cameras it has never seen. My thesis measures how much worse, finds out why, and tests what closes the gap.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-hub-line bg-hub-bg p-4 space-y-2">
                <span className="text-xs font-bold text-hub-accent uppercase tracking-wider">
                  What makes it hard
                </span>
                <ul className="text-xs text-hub-muted space-y-1.5 list-disc list-inside">
                  <li>Distant cameras: penguins only a few pixels across</li>
                  <li>Dense huddles where birds overlap</li>
                  <li>Night infrared frames where rocks look like penguins</li>
                  <li>Near-duplicate frames from fixed cameras, so data is split by time, not by image</li>
                </ul>
              </div>

              <div className="rounded-xl border border-hub-line bg-hub-bg p-4 space-y-2">
                <span className="text-xs font-bold text-hub-accent uppercase tracking-wider">
                  What I've found so far
                </span>
                <ul className="text-xs text-hub-muted space-y-1.5 list-disc list-inside">
                  <li>Error tracks how small penguins appear (camera distance) more than location</li>
                  <li>Adding empty night frames to training cuts false positives sharply</li>
                  <li>Higher resolution, scale augmentation and a small-object head don't fix distant cameras</li>
                  <li>Now testing how few labelled frames from a new camera close the gap</li>
                </ul>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/demo?sample=african-penguins"
                className="btn-lime inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold shadow-md"
              >
                <span>Try a penguin sample in the browser demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Side Info Box */}
          <div className="lg:col-span-4 rounded-2xl border border-hub-line bg-hub-surface/40 p-6 space-y-4">
            <h4 className="font-display text-base font-bold text-hub-fg flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-hub-accent" />
              Engineering Takeaway
            </h4>
            <p className="text-xs text-hub-muted leading-relaxed">
              "A model that scores well on its own validation set can still fail somewhere new. I test on sites the model has never seen, and I report error per site rather than one average."
            </p>
            <div className="border-t border-hub-line pt-3 text-xs text-hub-subtle font-mono space-y-1">
              <div>Data: Penguin Watch, 16 Antarctic sites</div>
              <div>Model: YOLO11 segmentation (Ultralytics, PyTorch)</div>
              <div>Metrics: counting MAE per site, false positives on empty frames</div>
              <div>Tooling: FiftyOne, Weights & Biases</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Technical Skills & Core Competencies */}
      <section id="skills" className="space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-hub-line pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-hub-accent">
              Expertise & Tooling
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-hub-fg mt-1">
              Technical Skills & Competencies
            </h2>
          </div>
          <span className="text-xs font-mono text-hub-accent bg-hub-accent/10 px-3 py-1 rounded-full border border-hub-accent/30 w-fit">
            AI/ML · Full-Stack · Data · IT
          </span>
        </div>

        <SkillsSection layout="comprehensive" showFilter={true} />
      </section>

      {/* 5. Education & Experience (Two-Column Layout) */}
      <section id="education" className="grid grid-cols-1 lg:grid-cols-2 gap-10 scroll-mt-24">
        {/* Education Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 border-b border-hub-line pb-3">
            <GraduationCap className="h-5 w-5 text-hub-accent" />
            <h2 className="font-display text-2xl font-bold text-hub-fg">Education</h2>
          </div>

          <div className="space-y-4">
            {educationHistory.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-l-4 border-hub-accent border-t border-b border-r border-hub-line bg-hub-surface/40 p-5 space-y-2 hover:border-hub-accent/50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-display text-base font-bold text-hub-fg">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-xs text-hub-accent bg-hub-accent/10 px-2 py-0.5 rounded border border-hub-accent/30 w-fit">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs font-medium text-hub-muted">{edu.institution}</p>
                <p className="text-xs text-hub-accent font-mono">{edu.focus}</p>
                <p className="text-xs text-hub-subtle leading-relaxed pt-1">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Column */}
        <div id="experience" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-2.5 border-b border-hub-line pb-3">
            <Briefcase className="h-5 w-5 text-hub-accent" />
            <h2 className="font-display text-2xl font-bold text-hub-fg">Experience</h2>
          </div>

          <div className="space-y-4">
            {workExperience.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-l-4 border-hub-accent border-t border-b border-r border-hub-line bg-hub-surface/40 p-5 space-y-2 hover:border-hub-accent/50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-display text-base font-bold text-hub-fg">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-hub-accent bg-hub-accent/10 px-2 py-0.5 rounded border border-hub-accent/30 w-fit">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs font-medium text-hub-muted">{exp.company} · {exp.type}</p>
                <ul className="text-xs text-hub-subtle space-y-1 list-disc list-inside pt-1">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Personal Philosophy */}
      <section id="philosophy" className="rounded-2xl border-l-4 border-t border-b border-r border-hub-accent bg-hub-surface/50 p-8 sm:p-10 shadow-xl lime-glow scroll-mt-24">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-hub-accent">
            <Compass className="h-4 w-4" />
            <span>Research & Engineering Philosophy</span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-hub-fg">
            Honest Results, Working Code
          </h3>

          <p className="text-base sm:text-lg text-hub-fg font-medium leading-relaxed">
            "Good ML work needs both careful evaluation and code that actually runs. I'd rather show where a model fails than report one flattering number."
          </p>

          <p className="text-xs sm:text-sm text-hub-muted leading-relaxed">
            Whether I'm working out why a detector misses distant penguins or keeping a web app fast on a phone, I care about what actually works. I prefer being honest about model limitations, failure cases, and real-world hurdles rather than overpromising.
          </p>
        </div>
      </section>

      {/* 6. Contact Invitation */}
      <section className="rounded-2xl border border-hub-line bg-hub-bg p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-display text-xl font-bold text-hub-fg">
            Hiring, or want to collaborate?
          </h3>
          <p className="text-xs text-hub-muted">
            I'm open to graduate and junior roles in software engineering, data and ML/computer vision, and to research collaboration.
          </p>
        </div>
        <Link
          to="/contact"
          className="btn-lime min-h-[44px] shrink-0 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold shadow-md"
        >
          <Mail className="h-4 w-4" />
          <span>Get In Touch</span>
        </Link>
      </section>
    </div>
  );
}
