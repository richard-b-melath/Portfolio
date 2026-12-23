import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { EffectBar } from './EffectBar';

const COLORS = ['255,178,87', '255,107,94', '127,224,174', '122,158,255', '255,236,196', '238,130,214'];
const MAX_SPARKS = 900;

interface Rocket { x: number; y: number; vx: number; vy: number; ty: number; color: string }
interface Spark { x: number; y: number; vx: number; vy: number; life: number; fade: number; drag: number; color: string }

/** The first week of January counts as New Year; otherwise count down to the next one. */
const newYear = (now: Date) => {
  const year = now.getFullYear();
  if (now.getMonth() === 0 && now.getDate() <= 7) return { year, left: 0 };
  return { year: year + 1, left: Math.max(0, new Date(year + 1, 0, 1).getTime() - now.getTime()) };
};

const FireworksCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    let frame = 0;
    let last = performance.now();
    let nextLaunch = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];

    const launch = (x: number, ty: number) => {
      const y = window.innerHeight + 10;
      rockets.push({ x, y, vx: (Math.random() - 0.5) * 50, vy: -Math.sqrt(2 * 420 * (y - ty)), ty, color: pick() });
    };

    const burst = (x: number, y: number, color: string) => {
      const kind = Math.random();
      const count = Math.min(kind < 0.3 ? 54 : 96, MAX_SPARKS - sparks.length);
      const second = pick();
      const size = 190 + Math.random() * 150;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        // Ring, willow or a full ball
        const speed = kind < 0.3 ? size : size * Math.sqrt(Math.random()) * 1.15;
        const willow = kind > 0.75;
        sparks.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          fade: willow ? 0.42 : 0.65 + Math.random() * 0.3,
          drag: willow ? 1.7 : 1.35,
          color: willow ? '255,210,122' : i % 3 ? color : second,
        });
      }
    };

    const onPointer = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest?.('[data-effect-bar], header')) launch(e.clientX, e.clientY);
    };

    const render = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;

      // Rub out a little of the last frame, which leaves trails
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(1, dt * 9)})`;
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = 'lighter';

      if (now > nextLaunch) {
        launch(window.innerWidth * (0.1 + Math.random() * 0.8), window.innerHeight * (0.14 + Math.random() * 0.36));
        nextLaunch = now + 350 + Math.random() * 750;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.vy += 420 * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        ctx.fillStyle = `rgba(${r.color}, 1)`;
        ctx.fillRect(r.x - 1.5, r.y - 5, 3, 10);
        if (r.y <= r.ty || r.vy >= -20) {
          rockets.splice(i, 1);
          burst(r.x, r.y, r.color);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const slow = Math.exp(-s.drag * dt);
        const px = s.x;
        const py = s.y;
        s.vx *= slow;
        s.vy = s.vy * slow + 95 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= s.fade * dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${s.color}, ${s.life})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointer);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

export const Fireworks = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const still = useReducedMotion();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { year, left } = newYear(now);
  const seconds = Math.ceil(left / 1000);
  const parts = [
    { value: Math.floor(seconds / 86400), label: de ? 'Tage' : 'days' },
    { value: Math.floor(seconds / 3600) % 24, label: de ? 'Std.' : 'hours' },
    { value: Math.floor(seconds / 60) % 60, label: de ? 'Min.' : 'minutes' },
    { value: seconds % 60, label: de ? 'Sek.' : 'seconds' },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-[42] bg-[#05060c]/90 cursor-pointer select-none"
      >
        {!still && <FireworksCanvas />}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 font-display font-extrabold text-ink">
          {seconds > 0 ? (
            <>
              <p className="text-3xl sm:text-5xl">{de ? `${year} beginnt in` : `${year} starts in`}</p>
              <div className="mt-4 flex gap-5 sm:gap-10" role="timer">
                {parts.map((part) => (
                  <div key={part.label}>
                    <div className="text-6xl sm:text-[9rem] leading-none tabular-nums">{String(part.value).padStart(2, '0')}</div>
                    <div className="mt-1 font-sans text-sm sm:text-base font-semibold text-ink-soft">{part.label}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-6xl sm:text-[9rem] leading-[0.9]">
              {de ? 'Frohes neues Jahr' : 'Happy New Year'}
              <br />
              {year}
            </p>
          )}
        </div>
      </motion.div>
      <EffectBar>
        {still
          ? de ? 'Countdown zum neuen Jahr' : 'New Year countdown'
          : de ? 'Tippe in den Himmel für eine Rakete' : 'Click the sky to launch a rocket'}
      </EffectBar>
    </>
  );
};
