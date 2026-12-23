import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { EffectBar } from './EffectBar';

/** Pairs of eyes, in percent of the screen. They hide when the torch gets close. */
const EYES = [
  [14, 34, 9], [82, 24, 7], [70, 70, 11], [28, 80, 8], [91, 56, 8], [46, 46, 7],
];

export const Blackout = () => {
  const { language } = useLanguage();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const eyes = [...el.querySelectorAll<SVGElement>('[data-eyes]')];

    const move = (x: number, y: number) => {
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
      eyes.forEach((pair) => {
        const box = pair.getBoundingClientRect();
        const near = Math.hypot(box.left + box.width / 2 - x, box.top + box.height / 2 - y) < 260;
        pair.style.opacity = near ? '0' : '1';
      });
    };

    const onPointer = (e: PointerEvent) => move(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => move(e.touches[0].clientX, e.touches[0].clientY);
    // Keyboard users carry the torch with their focus
    const onFocus = (e: FocusEvent) => {
      const box = (e.target as HTMLElement).getBoundingClientRect?.();
      if (box) move(box.left + box.width / 2, box.top + box.height / 2);
    };

    move(window.innerWidth / 2, window.innerHeight / 2);
    window.addEventListener('pointermove', onPointer);
    window.addEventListener('pointerdown', onPointer);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('focusin', onFocus);
    };
  }, []);

  return (
    <>
      <motion.div
        ref={root}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="fixed inset-0 z-[55] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle clamp(130px, 17vw, 230px) at var(--x, 50%) var(--y, 50%), rgba(255, 220, 150, 0.1) 0%, rgba(20, 14, 4, 0.12) 55%, rgba(3, 3, 5, 0.7) 82%, rgba(3, 3, 5, 0.985) 100%)',
        }}
        aria-hidden="true"
      >
        {EYES.map(([left, top, size], i) => (
          <svg
            key={left}
            data-eyes
            viewBox="0 0 60 24"
            className="absolute transition-opacity duration-200"
            style={{ left: `${left}%`, top: `${top}%`, width: size * 5 }}
          >
            <g className="blackout-eyes" style={{ animationDelay: `${i * -1.3}s` }}>
              <ellipse cx="14" cy="12" rx="9" ry="8" fill="#ffd27a" />
              <ellipse cx="46" cy="12" rx="9" ry="8" fill="#ffd27a" />
              <ellipse cx="14" cy="12" rx="2.5" ry="6.5" fill="#08080b" />
              <ellipse cx="46" cy="12" rx="2.5" ry="6.5" fill="#08080b" />
            </g>
          </svg>
        ))}
      </motion.div>
      <EffectBar>
        {language === 'de' ? 'Stromausfall! Du hast die Taschenlampe' : 'Power cut! You are holding the torch'}
      </EffectBar>
    </>
  );
};
