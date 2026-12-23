import { useEffect, useRef } from 'react';
import { useEnvironment, WeatherType } from '@/context/EnvironmentContext';

const COLUMN = 4;
const MELT_RADIUS = 85;

/** Deepest the snow may get at x: rolling drifts, 24 to 46px. */
const driftLimit = (x: number) => 35 + Math.sin(x * 0.006) * 7 + Math.sin(x * 0.017 + 2) * 4;

export const WeatherCanvas = ({ className }: { className?: string } = {}) => {
  const { weather } = useEnvironment();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -2000, y: -2000, vx: 0, vy: 0, isHovering: false });
  const splashesRef = useRef<{ x: number; y: number; vx: number; vy: number; alpha: number; r: number }[]>([]);

  // Depth of settled snow per column, kept while the weather changes so it can thaw
  const drift = useRef<number[]>([]);
  const puffs = useRef<{ x: number; y: number; vx: number; vy: number; r: number; life: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setupCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
      const columns = Math.ceil(width / COLUMN) + 1;
      drift.current = Array.from({ length: columns }, (_, i) => drift.current[i] ?? 0);
    };

    setupCanvasSize();
    window.addEventListener('resize', setupCanvasSize);

    let prevMouseX = -2000;
    let prevMouseY = -2000;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;

      mousePos.current.vx = currentX - prevMouseX;
      mousePos.current.vy = currentY - prevMouseY;
      mousePos.current.x = currentX;
      mousePos.current.y = currentY;
      mousePos.current.isHovering = true;

      prevMouseX = currentX;
      prevMouseY = currentY;
    };

    const handleMouseLeave = () => {
      mousePos.current.isHovering = false;
    };

    window.addEventListener('pointermove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // 1. SNOW PARTICLES (Winter mode)
    const snowCount = Math.min(Math.floor((width * height) / 11000), 110);
    const snowflakes = Array.from({ length: snowCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.4 + 0.8,
      fallSpeed: Math.random() * 1.2 + 0.7,
      driftSpeed: Math.random() * 0.6 - 0.3,
      melt: 0,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.03 + 0.015,
      alpha: Math.random() * 0.65 + 0.25,
      layer: Math.random() > 0.7 ? 'front' : Math.random() > 0.4 ? 'mid' : 'back',
    }));

    // 2. RAIN PARTICLES (Rainy mode)
    const rainCount = Math.min(Math.floor((width * height) / 7000), 160);
    const raindrops = Array.from({ length: rainCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: Math.random() * 24 + 14,
      speed: Math.random() * 16 + 18,
      alpha: Math.random() * 0.4 + 0.2,
      thickness: Math.random() * 1.2 + 0.6,
    }));

    // 3. SUNNY DUST MOTES (Sunny mode)
    const sunMoteCount = Math.min(Math.floor((width * height) / 14000), 75);
    const sunMotes = Array.from({ length: sunMoteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 1.0,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4 - 0.2,
      alpha: Math.random() * 0.5 + 0.25,
      glow: Math.random() * Math.PI * 2,
    }));

    let windForce = 0;

    const settle = (x: number, r: number) => {
      const snow = drift.current;
      const centre = Math.round(x / COLUMN);
      for (let o = -6; o <= 6; o++) {
        const i = centre + o;
        if (i < 0 || i >= snow.length) continue;
        const room = Math.max(0, 1 - snow[i] / driftLimit(i * COLUMN));
        snow[i] += r * 1.1 * Math.exp((-o * o) / 10) * room;
      }
    };

    const puff = (x: number, y: number) => {
      if (puffs.current.length > 45) return;
      puffs.current.push({
        x, y,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -Math.random() * 0.9 - 0.3,
        r: Math.random() * 2.5 + 1.5,
        life: 1,
      });
    };

    const drawDrift = (mx: number, my: number, hasMouse: boolean, snowing: boolean) => {
      const snow = drift.current;

      for (let i = 0; i < snow.length; i++) {
        if (!snowing) snow[i] *= 0.985;
        if (hasMouse && snow[i] > 0.3) {
          const dist = Math.hypot(i * COLUMN - mx, height - snow[i] - my);
          // Inside the pile counts as touching it
          const heat = my > height - snow[i] ? Math.abs(i * COLUMN - mx) : dist;
          if (heat < MELT_RADIUS) {
            snow[i] *= 1 - 0.09 * (1 - heat / MELT_RADIUS);
            if (Math.random() < 0.02) puff(i * COLUMN, height - snow[i]);
          }
        }
      }

      // Let steep edges slump into soft slopes
      for (let i = 1; i < snow.length - 1; i++) {
        snow[i] += ((snow[i - 1] + snow[i + 1]) / 2 - snow[i]) * 0.06;
      }

      if (snow.some((h) => h > 0.4)) {
        const fill = ctx.createLinearGradient(0, height - 46, 0, height);
        fill.addColorStop(0, '#ffffff');
        fill.addColorStop(1, '#bccbe2');
        ctx.beginPath();
        ctx.moveTo(0, height);
        snow.forEach((h, i) => ctx.lineTo(i * COLUMN, height - h));
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      }

      for (let i = puffs.current.length - 1; i >= 0; i--) {
        const p = puffs.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.r += 0.05;
        p.life -= 0.025;
        if (p.life <= 0) {
          puffs.current.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 220, 255, ${p.life * 0.45})`;
        ctx.fill();
      }
    };

    const render = (timestamp: number) => {
      ctx.clearRect(0, 0, width, height);

      const mx = mousePos.current.x;
      const my = mousePos.current.y;
      const hasMouse = mousePos.current.isHovering;

      // Mouse drag wind decay
      windForce *= 0.94;
      if (hasMouse) {
        windForce += (mousePos.current.vx * 0.03 - windForce) * 0.1;
      }

      // ==========================================
      // A. WINTER SNOWFALL MODE (DEFAULT)
      // ==========================================
      if (weather === 'snow' || weather === 'default') {
        for (let i = 0; i < snowflakes.length; i++) {
          const flake = snowflakes[i];
          flake.wobble += flake.wobbleSpeed;

          // Natural gentle sway + dynamic mouse wind
          const sway = Math.sin(flake.wobble) * 0.6;
          flake.x += sway + flake.driftSpeed + windForce * (flake.layer === 'front' ? 1.5 : 0.8);
          flake.y += flake.fallSpeed;

          // Flakes thaw as they near the cursor
          if (hasMouse) {
            const dist = Math.hypot(mx - flake.x, my - flake.y);
            if (dist < MELT_RADIUS) flake.melt = Math.min(1, flake.melt + 0.09 * (1.3 - dist / MELT_RADIUS));
          }

          // Land on the drift, or start again from the top once melted
          const ground = height - (drift.current[Math.round(flake.x / COLUMN)] ?? 0);
          const landed = flake.y >= ground;
          if (landed || flake.melt >= 1) {
            if (landed) settle(flake.x, flake.r * (1 - flake.melt));
            else puff(flake.x, flake.y);
            flake.y = -10;
            flake.x = Math.random() * width;
            flake.melt = 0;
          }
          if (flake.x < -20) flake.x = width + 20;
          if (flake.x > width + 20) flake.x = -20;

          // Draw snowflake with subtle soft glow
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.r * (1 - flake.melt), 0, Math.PI * 2);

          if (flake.layer === 'front') {
            ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
            ctx.shadowColor = 'rgba(27, 22, 54, 0.35)';
            ctx.shadowBlur = 3;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
            ctx.shadowBlur = 0;
          }
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }

      // ==========================================
      // B. CYBER RAIN MODE
      // ==========================================
      else if (weather === 'rain') {
        ctx.lineWidth = 1;

        for (let i = 0; i < raindrops.length; i++) {
          const drop = raindrops[i];
          drop.y += drop.speed;
          drop.x += windForce * 0.5 - 1.2; // Slight diagonal angle

          // Rain splash when hitting bottom or near mouse
          if (drop.y > height - 15) {
            if (Math.random() < 0.25 && splashesRef.current.length < 40) {
              splashesRef.current.push({
                x: drop.x,
                y: height - 6,
                vx: (Math.random() - 0.5) * 3,
                vy: -Math.random() * 2.5 - 1,
                alpha: 0.6,
                r: Math.random() * 1.2 + 0.8,
              });
            }
            drop.y = -drop.len;
            drop.x = Math.random() * width;
          }

          // Mouse umbrella deflection
          if (hasMouse) {
            const dx = mx - drop.x;
            const dy = my - drop.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 90) {
              drop.x -= (dx / dist) * 2;
            }
          }

          // Draw rain streak
          ctx.beginPath();
          ctx.strokeStyle = `rgba(200, 220, 255, ${drop.alpha})`;
          ctx.lineWidth = drop.thickness;
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - 1.5, drop.y + drop.len);
          ctx.stroke();
        }

        // Draw and update splashes
        for (let s = splashesRef.current.length - 1; s >= 0; s--) {
          const sp = splashesRef.current[s];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.15; // Gravity
          sp.alpha *= 0.92;

          if (sp.alpha < 0.02) {
            splashesRef.current.splice(s, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 220, 255, ${sp.alpha})`;
          ctx.fill();
        }
      }

      // ==========================================
      // C. RADIANT SUNNY MODE
      // ==========================================
      else if (weather === 'sunny') {
        // Draw top-right subtle warm sun aura
        const sunX = width - 120;
        const sunY = 90;
        const sunGradient = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, Math.min(width * 0.7, 500));
        sunGradient.addColorStop(0, 'rgba(255, 245, 210, 0.18)');
        sunGradient.addColorStop(0.3, 'rgba(255, 230, 180, 0.08)');
        sunGradient.addColorStop(1, 'transparent');

        ctx.fillStyle = sunGradient;
        ctx.fillRect(0, 0, width, height);

        // Sun dust motes
        for (let i = 0; i < sunMotes.length; i++) {
          const mote = sunMotes[i];
          mote.glow += 0.025;
          mote.x += mote.vx;
          mote.y += mote.vy;

          if (hasMouse) {
            const dx = mx - mote.x;
            const dy = my - mote.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 120) {
              const push = (120 - dist) / 120;
              mote.x -= (dx / dist) * push * 2;
              mote.y -= (dy / dist) * push * 2;
            }
          }

          if (mote.y < -10) mote.y = height + 10;
          if (mote.y > height + 10) mote.y = -10;
          if (mote.x < -10) mote.x = width + 10;
          if (mote.x > width + 10) mote.x = -10;

          const pulseAlpha = mote.alpha + Math.sin(mote.glow) * 0.15;
          ctx.beginPath();
          ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 250, 240, ${Math.max(0.1, pulseAlpha)})`;
          ctx.fill();
        }
      }

      drawDrift(mx, my, hasMouse, weather === 'snow' || weather === 'default');

      animationFrameId = requestAnimationFrame(render);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // A still scene: settled snow, nothing falling
      if (weather === 'snow' || weather === 'default') {
        drift.current = drift.current.map((_, i) => driftLimit(i * COLUMN) * 0.8);
        drawDrift(0, 0, false, true);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', setupCanvasSize);
      window.removeEventListener('pointermove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [weather]);

  return (
    <canvas
      ref={canvasRef}
      className={className || "fixed inset-0 w-full h-full pointer-events-none z-[15]"}
    />
  );
};
