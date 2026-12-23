import { useEffect } from 'react';
import { useEnvironment } from '@/context/EnvironmentContext';
import { useLanguage } from '@/context/LanguageContext';
import { EffectBar } from './EffectBar';

const PIECES = [
  'header > div', '.hero-name-back > span', '.hero-name-front', '.hero-figure svg', '.role-button',
  'main .panel', 'main h2', 'main h3', 'main p', 'main a', 'main button', 'main img', 'main dt', 'main dd', 'main li',
  'footer p', 'footer a', 'footer button',
].join(',');

const G = 2300;
const STEP = 1 / 120;
const MAX_SPEED = 2600;
const MAX_PIECES = 70;

interface Body {
  el: HTMLElement | SVGElement;
  /** Where it started */
  left: number; top: number; w: number; h: number;
  x: number; y: number; vx: number; vy: number;
  angle: number; spin: number; maxAngle: number;
  mass: number;
  /** The hero falls through the rest, or he would push everything off screen */
  ghost: boolean;
  /** Pieces it overlapped at the start, ignored until they part */
  overlapping: Set<Body>;
  transition: string;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const collectBodies = (): Body[] => {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const taken = new Set<Element>();
  const bodies: Body[] = [];

  for (const el of document.querySelectorAll<HTMLElement | SVGElement>(PIECES)) {
    if (bodies.length >= MAX_PIECES) break;
    const { left, top, width: w, height: h } = el.getBoundingClientRect();
    const ghost = el instanceof SVGElement;
    if (w < 12 || h < 10 || (!ghost && w * h > W * H * 0.45)) continue;
    const seen = Math.max(0, Math.min(left + w, W) - Math.max(left, 0)) * Math.max(0, Math.min(top + h, H) - Math.max(top, 0));
    if (!ghost && seen < w * h * 0.5) continue;
    let parent = el.parentElement;
    while (parent && !taken.has(parent)) parent = parent.parentElement;
    if (parent) continue;

    taken.add(el);
    const maxAngle = Math.min(16, 1500 / w);
    bodies.push({
      el, left, top, w, h, ghost, maxAngle,
      x: 0, y: 0,
      vx: (Math.random() - 0.5) * 160,
      vy: -Math.random() * 180,
      angle: 0,
      spin: (Math.random() - 0.5) * maxAngle * 5,
      // Softer than real area, so letters do not flatten the small pieces
      mass: Math.sqrt(w * h),
      overlapping: new Set(),
      transition: el.style.transition,
    });
  }

  bodies.forEach((a, i) =>
    bodies.slice(i + 1).forEach((b) => {
      if (overlap(a, b)) a.overlapping.add(b);
    }),
  );
  return bodies;
};

const overlap = (a: Body, b: Body) => {
  const dx = Math.min(a.left + a.x + a.w, b.left + b.x + b.w) - Math.max(a.left + a.x, b.left + b.x);
  const dy = Math.min(a.top + a.y + a.h, b.top + b.y + b.h) - Math.max(a.top + a.y, b.top + b.y);
  return dx > 0 && dy > 0 ? { dx, dy } : null;
};

const collide = (a: Body, b: Body, held: Body | null) => {
  const hit = overlap(a, b);
  if (a.overlapping.has(b)) {
    if (!hit) a.overlapping.delete(b);
    return;
  }
  if (!hit) return;

  const wa = a === held ? 0 : 1 / a.mass;
  const wb = b === held ? 0 : 1 / b.mass;
  const total = wa + wb;
  const vertical = hit.dy < hit.dx;
  const p = vertical ? 'y' : 'x';
  const v = vertical ? 'vy' : 'vx';
  const centre = (o: Body) => (vertical ? o.top + o.y + o.h / 2 : o.left + o.x + o.w / 2);
  const sign = centre(a) < centre(b) ? 1 : -1;

  const push = (Math.max(0, (vertical ? hit.dy : hit.dx) - 0.5) * 0.5) / total;
  a[p] -= sign * push * wa;
  b[p] += sign * push * wb;

  const closing = (a[v] - b[v]) * sign;
  if (closing > 0) {
    const impulse = (closing * (closing > 160 ? 1.22 : 1)) / total;
    a[v] -= sign * impulse * wa;
    b[v] += sign * impulse * wb;
    if (closing > 160) {
      a.spin += (Math.random() - 0.5) * a.maxAngle * 3;
      b.spin += (Math.random() - 0.5) * b.maxAngle * 3;
    }
    if (vertical) {
      const slide = (a.vx - b.vx) * 0.06;
      if (a !== held) a.vx -= slide;
      if (b !== held) b.vx += slide;
    }
  }
};

/** Glide every piece home, then leave no trace on it. */
const putBack = (bodies: Body[]) => {
  bodies.forEach(({ el }) => {
    el.style.transition = 'translate 650ms cubic-bezier(0.22, 1, 0.36, 1), rotate 650ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.translate = '0px 0px';
    el.style.rotate = '0deg';
  });
  window.setTimeout(() => {
    bodies.forEach(({ el, transition }) => {
      el.style.removeProperty('translate');
      el.style.removeProperty('rotate');
      el.style.transition = transition;
    });
    document.documentElement.removeAttribute('data-gravity');
  }, 680);
};

export const Gravity = () => {
  const { setEffect } = useEnvironment();
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.setAttribute('data-gravity', '');
    const bodies = collectBodies();
    bodies.forEach(({ el }) => { el.style.transition = 'none'; });

    let frame = 0;
    let last = performance.now();
    let spare = 0;
    let held: Body | null = null;
    let grip = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };

    const step = () => {
      const W = document.documentElement.clientWidth;
      const H = window.innerHeight - 6;

      for (const b of bodies) {
        if (b === held) {
          b.vx = clamp((pointer.x - grip.x - b.x) * 22, -MAX_SPEED, MAX_SPEED);
          b.vy = clamp((pointer.y - grip.y - b.y) * 22, -MAX_SPEED, MAX_SPEED);
          b.spin += (clamp(b.vx * 0.02, -b.maxAngle, b.maxAngle) - b.angle) * 0.6;
        } else {
          b.vy = clamp(b.vy + G * STEP, -MAX_SPEED, MAX_SPEED);
        }
        b.x += b.vx * STEP;
        b.y += b.vy * STEP;
        b.spin *= 0.965;
        b.angle = clamp(b.angle + b.spin * STEP, -b.maxAngle, b.maxAngle);
      }

      for (let pass = 0; pass < 8; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          if (bodies[i].ghost) continue;
          for (let j = i + 1; j < bodies.length; j++) {
            if (!bodies[j].ghost) collide(bodies[i], bodies[j], held);
          }
        }
        for (const b of bodies) {
          const floor = H - b.top - b.h;
          if (b.y > floor) {
            b.y = floor;
            if (b.vy > 0) b.vy = b.vy > 160 ? -b.vy * 0.24 : 0;
            b.vx *= 0.97;
          }
          if (b.ghost) continue;
          // Pieces wider than the window just stay centred on it
          const min = -b.left;
          const max = Math.max(min, W - b.left - b.w);
          if (b.x < min || b.x > max) {
            b.x = clamp(b.x, min, max);
            b.vx *= -0.3;
          }
        }
      }
    };

    const render = (now: number) => {
      spare = Math.min(0.05, spare + (now - last) / 1000);
      last = now;
      while (spare >= STEP) {
        step();
        spare -= STEP;
      }
      for (const b of bodies) {
        b.el.style.translate = `${b.x.toFixed(1)}px ${b.y.toFixed(1)}px`;
        b.el.style.rotate = `${b.angle.toFixed(2)}deg`;
      }
      frame = requestAnimationFrame(render);
    };

    const outside = (e: Event) => !!(e.target as HTMLElement).closest?.('[data-effect-bar], [data-terminal]');

    const grab = (e: PointerEvent) => {
      if (outside(e)) return;
      e.preventDefault();
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      // Smallest piece under the pointer wins
      held = bodies
        .filter((b) => {
          const x = e.clientX - b.left - b.x;
          const y = e.clientY - b.top - b.y;
          return x > -6 && y > -6 && x < b.w + 6 && y < b.h + 6;
        })
        .sort((a, b) => a.mass - b.mass)[0] ?? null;
      if (held) grip = { x: pointer.x - held.x, y: pointer.y - held.y };
    };
    const drag = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const release = () => { held = null; };
    // Throwing a link around should not follow it
    const swallow = (e: Event) => {
      if (outside(e)) return;
      e.preventDefault();
      e.stopPropagation();
    };
    const stop = () => setEffect('none');

    window.addEventListener('pointerdown', grab, true);
    window.addEventListener('pointermove', drag);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    window.addEventListener('click', swallow, true);
    window.addEventListener('dragstart', swallow, true);
    window.addEventListener('resize', stop);
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointerdown', grab, true);
      window.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('click', swallow, true);
      window.removeEventListener('dragstart', swallow, true);
      window.removeEventListener('resize', stop);
      putBack(bodies);
    };
  }, [setEffect]);

  return (
    <EffectBar>
      {language === 'de' ? 'Schwerkraft an! Nimm etwas und wirf es' : 'Gravity is on! Grab something and throw it'}
    </EffectBar>
  );
};
