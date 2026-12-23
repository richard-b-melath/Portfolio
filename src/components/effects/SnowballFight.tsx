import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { EffectBar } from './EffectBar';

const HITS_TO_WIN = 3;
const FLIGHT = 0.42; // seconds
const COOLDOWN = 160; // ms

interface Ball { sx: number; sy: number; tx: number; ty: number; t: number }
interface Bit { x: number; y: number; vx: number; vy: number; r: number; life: number }
interface Splat { x: number; y: number; life: number; blobs: [number, number, number][] }

export const SnowballFight = () => {
  const { language } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState({ hits: 0, knockouts: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const balls: Ball[] = [];
    const bits: Bit[] = [];
    const splats: Splat[] = [];
    let hits = 0;
    let frame = 0;
    let last = performance.now();
    let lastThrow = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const throwBall = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastThrow < COOLDOWN) return;
      lastThrow = now;
      balls.push({ sx: window.innerWidth / 2, sy: window.innerHeight + 30, tx: e.clientX, ty: e.clientY, t: 0 });
    };

    const impact = (x: number, y: number) => {
      for (let i = 0; i < 16; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 60 + Math.random() * 240;
        bits.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 90, r: 1.5 + Math.random() * 4, life: 1 });
      }

      const snowman = document.querySelector<HTMLElement>('[data-snowman-phase]');
      const box = snowman?.getBoundingClientRect();
      const hit =
        box && x > box.left + 14 && x < box.right - 14 && y > box.top - 6 && y < box.bottom + 6;

      if (!hit) {
        splats.push({
          x, y, life: 1,
          blobs: Array.from({ length: 7 }, () => [(Math.random() - 0.5) * 34, (Math.random() - 0.5) * 30, 5 + Math.random() * 9]),
        });
        return;
      }
      if (snowman?.dataset.snowmanPhase === 'crushed') return;

      hits += 1;
      const knockout = hits >= HITS_TO_WIN;
      if (knockout) hits = 0;
      window.dispatchEvent(new CustomEvent('snowman-hit', { detail: { knockout } }));
      setScore((prev) => ({ hits, knockouts: prev.knockouts + (knockout ? 1 : 0) }));
    };

    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };

    const render = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = splats.length - 1; i >= 0; i--) {
        const s = splats[i];
        s.life -= dt / 2.4;
        s.y += dt * 9;
        if (s.life <= 0) splats.splice(i, 1);
        else s.blobs.forEach(([dx, dy, r]) => dot(s.x + dx, s.y + dy, r, `rgba(232, 240, 252, ${Math.min(1, s.life * 2)})`));
      }

      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        b.t += dt / FLIGHT;
        if (b.t >= 1) {
          balls.splice(i, 1);
          impact(b.tx, b.ty);
          continue;
        }
        // Shrinks as it flies away from you, with a slight lob
        const x = b.sx + (b.tx - b.sx) * b.t;
        const y = b.sy + (b.ty - b.sy) * b.t - Math.sin(b.t * Math.PI) * 70;
        const r = 30 - 18 * b.t;
        dot(x, y, r, '#a9b9d4');
        dot(x - r * 0.14, y - r * 0.14, r * 0.84, '#ffffff');
      }

      for (let i = bits.length - 1; i >= 0; i--) {
        const p = bits[i];
        p.vy += 620 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt * 1.5;
        if (p.life <= 0) bits.splice(i, 1);
        else dot(p.x, p.y, p.r, `rgba(255, 255, 255, ${p.life})`);
      }

      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointerdown', throwBall);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', throwBall);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 z-[45] w-full h-full cursor-crosshair touch-none" aria-hidden="true" />
      <EffectBar>
        {language === 'de'
          ? `Triff den Schneemann! Treffer ${score.hits}/${HITS_TO_WIN}, K.-o. ${score.knockouts}`
          : `Hit the snowman! Hits ${score.hits}/${HITS_TO_WIN}, knockouts ${score.knockouts}`}
      </EffectBar>
    </>
  );
};
