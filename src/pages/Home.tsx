import { Link } from 'react-router-dom';
import { ArrowRight, Target } from 'lucide-react';
import Hero from '../components/hub/Hero';
import AboutCards from '../components/hub/AboutCards';
import ProjectsGrid from '../components/hub/ProjectsGrid';
import EngineeringSection from '../components/hub/EngineeringSection';
import ExperienceTimeline from '../components/hub/ExperienceTimeline';
import SkillGroups from '../components/hub/SkillGroups';
import ContactCards from '../components/hub/ContactCards';
import WorkWithMe from '../components/hub/WorkWithMe';

/**
 * The portfolio landing page, in the order a recruiter reads it: who I am, about me and the numbers,
 * my research, what I have built and how, my experience, my skills, and how to reach me.
 */
export default function Home() {
  return (
    <div className="space-y-24 pb-16 md:space-y-32">
      <Hero />

      <AboutCards />

      {/* Research */}
      <section id="research" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-[#16213E] border-l-4 border-l-[#32FF00] bg-[#16213E]/50 p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#32FF00]/40 bg-[#32FF00]/10 text-[#32FF00]">
              <Target className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="rounded-full border border-slate-500 bg-slate-800 px-3 py-1 font-mono text-xs font-semibold text-white">MSc thesis · in progress</span>
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-white">Small-Object Detection Research</h2>
            <p className="text-sm font-medium text-[#32FF00]">Counting penguins at camera sites the model has never seen</p>
            <p className="text-sm leading-relaxed text-[#CCCCCC]">
              My thesis trains a penguin detector on some Antarctic Penguin Watch camera sites and tests how well it counts at sites it has never seen. So far the error tracks how small the penguins appear (camera distance) more than where the camera is, so I'm measuring how few labelled frames from a new camera it takes to close the gap.
            </p>
            <p className="text-sm leading-relaxed text-[#CCCCCC]">
              Before this, I co-wrote two papers accepted at SATNAC 2026 and SACAIR 2026, comparing NMS-based detectors with end-to-end decoding (RF-DETR) for dense small objects.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['PyTorch', 'YOLO11', 'Cross-site generalisation', 'Few-shot labelling', 'FiftyOne', 'Weights & Biases'].map((t) => (
              <span key={t} className="rounded-lg border border-[#16213E] bg-[#0F1419] px-2.5 py-1 font-mono text-xs text-[#CCCCCC]">
                {t}
              </span>
            ))}
          </div>
          <Link to="/about#research" className="inline-flex items-center gap-1.5 text-sm font-bold text-white underline-offset-4 hover:underline">
            Read the full research details <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ProjectsGrid />

      <EngineeringSection />

      <ExperienceTimeline />

      <SkillGroups />

      <ContactCards />

      <WorkWithMe />
    </div>
  );
}
