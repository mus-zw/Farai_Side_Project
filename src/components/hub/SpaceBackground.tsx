import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../../utils/motion';
import { isUnthemedPath } from '../../utils/theme';

/**
 * A fixed backdrop behind every portfolio page, with one scene per theme.
 *
 * Dark: deep space: twinkling stars in three depths, a crescent
 * moon, a Mars-like planet, a ringed planet, a small ice giant, a slowly turning spiral galaxy, soft
 * nebula clouds and the odd shooting star. It stays put while the page scrolls, and each layer drifts
 * at its own speed (parallax), so new bodies float into view further down the page.
 *
 * Bodies are painted once to small offscreen canvases and then just copied each frame, so a frame is
 * cheap. The loop pauses on a hidden tab; with reduced motion it draws one still frame.
 *
 * Light: a bright "lab notebook": slow pastel colour clouds, a faint dot grid like graph paper, and
 * floating outline shapes (rings, plus signs, triangles, keypoint links and detection boxes with
 * labels, a nod to the computer vision work) that drift and bob at different scroll speeds.
 */

type Sprite = HTMLCanvasElement;

function sprite(size: number, paint: (c: CanvasRenderingContext2D, s: number) => void): Sprite {
  const cv = document.createElement('canvas');
  cv.width = cv.height = Math.ceil(size);
  const c = cv.getContext('2d')!;
  paint(c, size);
  return cv;
}

/** Seeded random, so the sky looks the same on every visit and between theme switches. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function glow(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, alpha: number) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'transparent');
  c.globalAlpha = alpha;
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.globalAlpha = 1;
}

function makeMoon(r: number): Sprite {
  const s = r * 4;
  return sprite(s, (c) => {
    const m = s / 2;
    glow(c, m, m, r * 1.9, 'rgba(255,244,214,0.55)', 0.6);
    // The lit disc, with a few faint craters.
    const body = document.createElement('canvas');
    body.width = body.height = s;
    const b = body.getContext('2d')!;
    const g = b.createRadialGradient(m - r * 0.3, m - r * 0.3, r * 0.1, m, m, r);
    g.addColorStop(0, '#FFF8E4');
    g.addColorStop(1, '#E6D7AE');
    b.fillStyle = g;
    b.beginPath();
    b.arc(m, m, r, 0, Math.PI * 2);
    b.fill();
    b.fillStyle = 'rgba(160,140,100,0.25)';
    for (const [dx, dy, cr] of [[-0.35, -0.2, 0.18], [0.1, 0.35, 0.12], [-0.5, 0.3, 0.1], [-0.15, -0.55, 0.08]]) {
      b.beginPath();
      b.arc(m + dx * r, m + dy * r, cr * r, 0, Math.PI * 2);
      b.fill();
    }
    // Cut the shadow out to leave a crescent.
    b.globalCompositeOperation = 'destination-out';
    b.beginPath();
    b.arc(m + r * 0.55, m - r * 0.2, r * 0.92, 0, Math.PI * 2);
    b.fill();
    c.drawImage(body, 0, 0);
  });
}

function makeMars(r: number): Sprite {
  const s = r * 3.2;
  return sprite(s, (c) => {
    const m = s / 2;
    glow(c, m, m, r * 1.5, 'rgba(255,110,60,0.5)', 0.45);
    c.save();
    c.beginPath();
    c.arc(m, m, r, 0, Math.PI * 2);
    c.clip();
    const g = c.createRadialGradient(m - r * 0.35, m - r * 0.35, r * 0.1, m, m, r);
    g.addColorStop(0, '#F08A4B');
    g.addColorStop(0.6, '#C1440E');
    g.addColorStop(1, '#6E2208');
    c.fillStyle = g;
    c.fillRect(0, 0, s, s);
    // Dark plains and a polar cap.
    const rand = rng(7);
    c.fillStyle = 'rgba(80,25,10,0.35)';
    for (let i = 0; i < 7; i++) {
      c.beginPath();
      c.ellipse(m + (rand() - 0.5) * r * 1.4, m + (rand() - 0.5) * r * 1.2, r * (0.15 + rand() * 0.25), r * (0.06 + rand() * 0.12), rand() * Math.PI, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = 'rgba(255,245,235,0.75)';
    c.beginPath();
    c.ellipse(m, m - r * 0.93, r * 0.35, r * 0.12, 0, 0, Math.PI * 2);
    c.fill();
    // Night side.
    const shade = c.createLinearGradient(m - r, m - r, m + r, m + r);
    shade.addColorStop(0.45, 'rgba(0,0,0,0)');
    shade.addColorStop(1, 'rgba(0,0,0,0.7)');
    c.fillStyle = shade;
    c.fillRect(0, 0, s, s);
    c.restore();
  });
}

function makeRinged(r: number): Sprite {
  const s = r * 5;
  return sprite(s, (c) => {
    const m = s / 2;
    const tilt = -0.35;
    const ring = (front: boolean) => {
      c.save();
      c.translate(m, m);
      c.rotate(tilt);
      c.beginPath();
      if (front) c.rect(-s, 0, s * 2, s);
      else c.rect(-s, -s, s * 2, s);
      c.clip();
      for (const [rr, a, w] of [[2.1, 0.55, 0.22], [1.75, 0.8, 0.28], [1.45, 0.5, 0.12]]) {
        c.strokeStyle = `rgba(226,200,150,${a})`;
        c.lineWidth = r * w;
        c.beginPath();
        c.ellipse(0, 0, r * rr, r * rr * 0.28, 0, 0, Math.PI * 2);
        c.stroke();
      }
      c.restore();
    };
    glow(c, m, m, r * 1.6, 'rgba(240,210,150,0.45)', 0.35);
    ring(false);
    c.save();
    c.beginPath();
    c.arc(m, m, r, 0, Math.PI * 2);
    c.clip();
    c.translate(m, m);
    c.rotate(tilt);
    const bands = ['#E9D3A2', '#D4B377', '#E3C690', '#C19A5B', '#E8D2A0', '#CFAE73'];
    bands.forEach((col, i) => {
      c.fillStyle = col;
      c.fillRect(-r * 1.5, -r + (i * 2 * r) / bands.length, r * 3, (2 * r) / bands.length + 1);
    });
    c.setTransform(1, 0, 0, 1, 0, 0);
    const shade = c.createLinearGradient(m - r, m - r, m + r, m + r);
    shade.addColorStop(0.4, 'rgba(0,0,0,0)');
    shade.addColorStop(1, 'rgba(0,0,0,0.65)');
    c.fillStyle = shade;
    c.fillRect(0, 0, s, s);
    c.restore();
    ring(true);
  });
}

function makeIce(r: number): Sprite {
  const s = r * 3.2;
  return sprite(s, (c) => {
    const m = s / 2;
    glow(c, m, m, r * 1.5, 'rgba(90,170,255,0.5)', 0.45);
    const g = c.createRadialGradient(m - r * 0.35, m - r * 0.35, r * 0.1, m, m, r);
    g.addColorStop(0, '#9FD8FF');
    g.addColorStop(0.65, '#3F7FD6');
    g.addColorStop(1, '#16306B');
    c.fillStyle = g;
    c.beginPath();
    c.arc(m, m, r, 0, Math.PI * 2);
    c.fill();
  });
}

function makeGalaxy(r: number): Sprite {
  const s = r * 2.4;
  return sprite(s, (c) => {
    const m = s / 2;
    glow(c, m, m, r, 'rgba(150,120,255,0.55)', 0.5);
    glow(c, m, m, r * 0.35, 'rgba(255,235,210,0.95)', 0.9);
    const rand = rng(42);
    // Two logarithmic spiral arms of small stars.
    for (let arm = 0; arm < 2; arm++) {
      for (let i = 0; i < 420; i++) {
        const t = rand() * 3.4;
        const rad = r * 0.08 * Math.exp(0.72 * t);
        if (rad > r) continue;
        const a = t * 1.6 + arm * Math.PI + (rand() - 0.5) * 0.5;
        const x = m + Math.cos(a) * rad + (rand() - 0.5) * r * 0.06;
        const y = m + Math.sin(a) * rad * 0.55 + (rand() - 0.5) * r * 0.05;
        const pick = rand();
        c.fillStyle = pick < 0.55 ? 'rgba(200,190,255,0.8)' : pick < 0.85 ? 'rgba(140,200,255,0.7)' : 'rgba(255,200,230,0.8)';
        const sz = rand() * 1.4 + 0.4;
        c.fillRect(x, y, sz, sz);
      }
    }
  });
}

function makeNebula(r: number, a: string, b: string): Sprite {
  const s = r * 2;
  return sprite(s, (c) => {
    const m = s / 2;
    const rand = rng(r | 0);
    for (let i = 0; i < 6; i++) {
      glow(c, m + (rand() - 0.5) * r * 0.9, m + (rand() - 0.5) * r * 0.6, r * (0.45 + rand() * 0.4), i % 2 ? a : b, 0.35);
    }
  });
}

type Body = {
  img: Sprite;
  /** Horizontal position as a fraction of the viewport width. */
  fx: number;
  /** Vertical position within one parallax cycle, as a fraction of it. */
  fy: number;
  /** How fast it drifts as the page scrolls (0 = fixed). */
  speed: number;
  spin?: number;
  alpha: number;
};

export default function SpaceBackground() {
  const { pathname } = useLocation();
  const hidden = isUnthemedPath(pathname);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (hidden) return;
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;

    let w = 0;
    let h = 0;
    let light = document.documentElement.getAttribute('data-theme') === 'light';
    type Star = { x: number; y: number; r: number; layer: number; phase: number; tw: number; warm: number };
    let stars: Star[] = [];
    let bodies: Body[] = [];
    let nebulae: Body[] = [];
    type Shape = { kind: 'box' | 'ring' | 'plus' | 'tri' | 'keys'; fx: number; fy: number; speed: number; size: number; color: string; phase: number; spin: number; label?: string; aspect: number };
    let shapes: Shape[] = [];
    let grid: CanvasPattern | null = null;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let shooting: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let nextShot = performance.now() + 4000;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rand = rng(2026);
      const count = Math.max(90, Math.min(320, Math.round((w * h) / 5200)));
      stars = Array.from({ length: count }, () => {
        const layer = rand() < 0.6 ? 0 : rand() < 0.7 ? 1 : 2;
        return {
          x: rand() * w,
          y: rand() * h,
          r: layer === 0 ? rand() * 0.7 + 0.4 : layer === 1 ? rand() * 0.9 + 0.7 : rand() * 1.1 + 1.1,
          layer,
          phase: rand() * Math.PI * 2,
          tw: 0.6 + rand() * 1.8,
          warm: rand(),
        };
      });

      // Smaller bodies on phones so they don't crowd the text.
      const k = Math.max(0.55, Math.min(1, w / 1280));
      bodies = [
        { img: makeMoon(46 * k), fx: 0.86, fy: 0.2, speed: 0.12, alpha: 0.95 },
        { img: makeMars(30 * k), fx: 0.1, fy: 0.42, speed: 0.22, alpha: 0.9 },
        { img: makeGalaxy(150 * k), fx: 0.78, fy: 0.62, speed: 0.08, spin: 0.012, alpha: 0.75 },
        { img: makeRinged(26 * k), fx: 0.2, fy: 0.86, speed: 0.18, alpha: 0.9 },
        { img: makeIce(14 * k), fx: 0.55, fy: 0.3, speed: 0.3, alpha: 0.85 },
      ];
      const lr = rng(77);
      const COLORS = ['28,116,0', '0,111,133', '194,65,12', '109,40,217'];
      const LABELS = ['penguin 0.94', 'person 0.88', 'car 0.91', 'bird 0.97', 'dog 0.86', 'bicycle 0.79'];
      const kinds: Shape['kind'][] = ['box', 'ring', 'plus', 'box', 'tri', 'keys', 'ring', 'plus', 'box', 'tri', 'ring', 'keys', 'plus', 'box', 'ring', 'tri'];
      shapes = kinds.slice(0, w < 700 ? 10 : 16).map((kind, i) => ({
        kind,
        fx: ((i * 0.618) % 1) * 0.9 + 0.05,
        fy: (i + lr() * 0.6) / 16,
        speed: 0.06 + lr() * 0.22,
        size: (kind === 'box' ? 70 + lr() * 60 : kind === 'ring' ? 18 + lr() * 34 : 12 + lr() * 14) * k,
        color: COLORS[i % COLORS.length],
        phase: lr() * Math.PI * 2,
        spin: (lr() - 0.5) * 0.6,
        label: kind === 'box' ? LABELS[i % LABELS.length] : undefined,
        aspect: 0.6 + lr() * 0.5,
      }));
      const tile = document.createElement('canvas');
      tile.width = tile.height = 26;
      const tc = tile.getContext('2d')!;
      tc.fillStyle = 'rgba(15,20,25,0.11)';
      tc.beginPath();
      tc.arc(13, 13, 1, 0, Math.PI * 2);
      tc.fill();
      grid = ctx.createPattern(tile, 'repeat');

      nebulae = [
        { img: makeNebula(320 * k, 'rgba(130,80,255,0.35)', 'rgba(0,200,255,0.25)'), fx: 0.2, fy: 0.18, speed: 0.04, alpha: 0.55 },
        { img: makeNebula(280 * k, 'rgba(255,80,160,0.25)', 'rgba(90,60,255,0.3)'), fx: 0.85, fy: 0.72, speed: 0.04, alpha: 0.5 },
      ];
    };

    // One parallax cycle is a bit over two screens tall; bodies come round again on long pages.
    const place = (b: Body, scroll: number) => {
      const cycle = h * 2.4;
      const y = (((b.fy * cycle - scroll * b.speed) % cycle) + cycle) % cycle - h * 0.2;
      return { x: b.fx * w + pointer.x * b.speed * 60, y: y + pointer.y * b.speed * 40 };
    };

    const drawLight = (t: number, scroll: number) => {
      // Pastel colour clouds, drifting slowly.
      const blobs: [number, number, string, number][] = [
        [0.15, 0.15, '60,200,120', 0.2],
        [0.85, 0.3, '40,150,230', 0.16],
        [0.3, 0.8, '255,160,90', 0.15],
        [0.75, 0.85, '150,110,255', 0.13],
      ];
      const R = Math.max(w, h) * 0.5;
      blobs.forEach(([fx, fy, rgb, a], i) => {
        const x = fx * w + Math.sin(t * 0.00008 + i * 1.7) * w * 0.08 + pointer.x * 30;
        const y = ((((fy * h * 1.6 - scroll * 0.05) % (h * 1.6)) + h * 1.6) % (h * 1.6)) - h * 0.3 + Math.cos(t * 0.00006 + i) * h * 0.06;
        const g = ctx.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, `rgba(${rgb},${a})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });

      // Graph-paper dots, scrolling a little slower than the page.
      if (grid) {
        const off = -((scroll * 0.15) % 26);
        ctx.save();
        ctx.translate(pointer.x * 6, off + pointer.y * 6);
        ctx.fillStyle = grid;
        ctx.fillRect(-26, -26, w + 52, h + 52);
        ctx.restore();
      }

      ctx.font = `600 ${Math.round(10 * Math.max(0.8, Math.min(1, w / 1280)))}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const sh of shapes) {
        const cycle = h * 2.4;
        const x = sh.fx * w + pointer.x * sh.speed * 60;
        const y = ((((sh.fy * cycle - scroll * sh.speed) % cycle) + cycle) % cycle) - h * 0.2 + Math.sin(t * 0.0006 + sh.phase) * 8 + pointer.y * sh.speed * 40;
        const rot = t * 0.0002 * sh.spin + sh.phase;
        const c = (a: number) => `rgba(${sh.color},${a})`;
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = c(0.42);
        ctx.fillStyle = c(0.42);
        ctx.save();
        ctx.translate(x, y);
        if (sh.kind === 'box') {
          // Detection box: corner brackets and a label tag.
          const bw = sh.size;
          const bh = sh.size * sh.aspect;
          const L = Math.min(bw, bh) * 0.28;
          const corners: [number, number, number, number][] = [[-1, -1, 1, 1], [1, -1, -1, 1], [-1, 1, 1, -1], [1, 1, -1, -1]];
          ctx.lineWidth = 2;
          for (const [sx, sy, dx, dy] of corners) {
            const cx = (sx * bw) / 2;
            const cy = (sy * bh) / 2;
            ctx.beginPath();
            ctx.moveTo(cx + dx * L, cy);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx, cy + dy * L);
            ctx.stroke();
          }
          ctx.setLineDash([3, 5]);
          ctx.lineWidth = 1;
          ctx.strokeStyle = c(0.18);
          ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
          ctx.setLineDash([]);
          if (sh.label) {
            const tw = ctx.measureText(sh.label).width + 10;
            ctx.fillStyle = c(0.55);
            ctx.fillRect(-bw / 2, -bh / 2 - 16, tw, 15);
            ctx.fillStyle = 'rgba(255,255,255,0.95)';
            ctx.fillText(sh.label, -bw / 2 + 5, -bh / 2 - 5);
          }
        } else if (sh.kind === 'ring') {
          ctx.beginPath();
          ctx.arc(0, 0, sh.size, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 0.5;
          ctx.beginPath();
          ctx.arc(0, 0, sh.size * 0.55, rot, rot + Math.PI * 1.2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else if (sh.kind === 'plus') {
          ctx.rotate(rot);
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(-sh.size, 0);
          ctx.lineTo(sh.size, 0);
          ctx.moveTo(0, -sh.size);
          ctx.lineTo(0, sh.size);
          ctx.stroke();
        } else if (sh.kind === 'tri') {
          ctx.rotate(rot);
          ctx.beginPath();
          for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
            ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * sh.size * 1.3, Math.sin(a) * sh.size * 1.3);
          }
          ctx.closePath();
          ctx.stroke();
        } else {
          // Keypoint links, like a pose skeleton fragment.
          const pts: [number, number][] = [[-sh.size * 1.6, sh.size], [0, -sh.size * 0.4], [sh.size * 1.4, sh.size * 0.6], [sh.size * 0.4, -sh.size * 1.8]];
          ctx.rotate(rot * 0.3);
          ctx.strokeStyle = c(0.3);
          ctx.beginPath();
          ctx.moveTo(...pts[0]);
          ctx.lineTo(...pts[1]);
          ctx.lineTo(...pts[2]);
          ctx.moveTo(...pts[1]);
          ctx.lineTo(...pts[3]);
          ctx.stroke();
          for (const [px, py] of pts) {
            ctx.beginPath();
            ctx.arc(px, py, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }
    };

    const draw = (t: number) => {
      const scroll = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      if (light) {
        drawLight(t, scroll);
        return;
      }
      const soft = 1;

      for (const n of nebulae) {
        const p = place(n, scroll);
        ctx.globalAlpha = n.alpha;
        ctx.drawImage(n.img, p.x - n.img.width / 2, p.y - n.img.height / 2);
      }

      const speeds = [0.02, 0.05, 0.09];
      for (const s of stars) {
        const y = (((s.y - scroll * speeds[s.layer]) % h) + h) % h;
        const x = s.x + pointer.x * (s.layer + 1) * 4;
        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.001 * s.tw + s.phase);
        ctx.globalAlpha = twinkle * (s.layer === 2 ? 1 : 0.8);
        ctx.fillStyle = s.warm > 0.85 ? '#FFE2B8' : s.warm > 0.65 ? '#BFD9FF' : '#FFFFFF';
        if (s.layer === 2) {
          // Bright stars get a soft cross flare.
          ctx.fillRect(x - s.r * 2.2, y - 0.3, s.r * 4.4, 0.6);
          ctx.fillRect(x - 0.3, y - s.r * 2.2, 0.6, s.r * 4.4);
        }
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const b of bodies) {
        const p = place(b, scroll);
        ctx.globalAlpha = b.alpha;
        if (b.spin) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(t * 0.001 * b.spin);
          ctx.drawImage(b.img, -b.img.width / 2, -b.img.height / 2);
          ctx.restore();
        } else {
          ctx.drawImage(b.img, p.x - b.img.width / 2, p.y - b.img.height / 2);
        }
      }

      if (shooting) {
        const tail = 90;
        const len = Math.hypot(shooting.vx, shooting.vy);
        const g = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x - (shooting.vx / len) * tail, shooting.y - (shooting.vy / len) * tail);
        g.addColorStop(0, 'rgba(255,255,255,0.95)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = Math.min(1, shooting.life) * soft;
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shooting.x, shooting.y);
        ctx.lineTo(shooting.x - (shooting.vx / len) * tail, shooting.y - (shooting.vy / len) * tail);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const step = (t: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      if (!shooting && t > nextShot) {
        const fromLeft = Math.random() < 0.5;
        shooting = {
          x: fromLeft ? Math.random() * w * 0.5 : w * 0.5 + Math.random() * w * 0.5,
          y: Math.random() * h * 0.4,
          vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 4),
          vy: 3 + Math.random() * 2,
          life: 1.4,
        };
      }
      if (shooting) {
        shooting.x += shooting.vx;
        shooting.y += shooting.vy;
        shooting.life -= 0.016;
        if (shooting.life <= 0 || shooting.x < -100 || shooting.x > w + 100 || shooting.y > h + 100) {
          shooting = null;
          nextShot = t + 5000 + Math.random() * 7000;
        }
      }
    };

    build();
    const still = prefersReducedMotion();
    let raf = 0;
    let running = false;
    const loop = (t: number) => {
      step(t);
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (still || running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    draw(0);
    if (!document.hidden) start();

    const onVis = () => (document.hidden ? stop() : start());
    const onResize = () => {
      build();
      draw(performance.now());
    };
    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / w - 0.5;
      pointer.ty = e.clientY / h - 0.5;
    };
    // With reduced motion there is no loop, so redraw on scroll to keep the layers in step.
    const onScroll = () => still && draw(0);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    const mo = new MutationObserver(() => {
      light = document.documentElement.getAttribute('data-theme') === 'light';
      draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      stop();
      mo.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [hidden]);

  if (hidden) return null;
  return <canvas ref={canvas} aria-hidden="true" data-testid="space-background" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
