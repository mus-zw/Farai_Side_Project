const TECH = ['Python', 'PyTorch', 'Ultralytics YOLO', 'RF-DETR', 'ONNX Runtime Web', 'WebGPU', 'MediaPipe', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'FastAPI', 'Firebase', 'SQL', 'FiftyOne', 'Weights & Biases', 'Docker', 'Linux', 'Git'];

/** An endless strip of the tools I use. Pauses on hover; still (and wrapping) with reduced motion. */
export default function TechMarquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {TECH.map((t) => (
        <li key={t} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-hub-line bg-hub-surface/50 px-4 py-2 font-mono text-xs text-hub-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-hub-accent" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden py-2" aria-label="Tools I use" role="region" data-testid="tech-marquee">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
