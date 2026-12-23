import React, { useCallback, useEffect, useRef, useState } from 'react';
import { animate, motion, AnimatePresence, useMotionValue, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { CrushedSnowman, SnowmanFigure } from './SnowmanFigure';
import { useEnvironment } from '@/context/EnvironmentContext';

type Phase = 'standing' | 'held' | 'falling' | 'landed' | 'crushed';

const GREETING = "Hello! I'm Snow-AI 2.0! Pick me up if you like! ❄️";
const QUOTES = [
  'Brrr! Data Science at Trier University is cool! ❄️',
  'Agentic AI & LLMs deployed! 🤖',
  'Have you met Shankarani, the campus AI assistant? 🎓',
  'Snowing in Trier, Germany! 🇩🇪',
  "Try typing 'merry christmas' in the CLI for decorations! 🎄",
  'Beep Boop! Sending cryptographic warmth! ❤️',
];

const HIT_LINES = ['Hey! Right in the buttons!', 'Brrr! Lucky throw!'];

const GRAVITY = 2600; // px per second squared
const REBUILD_AFTER = 4500;
const EDGE = 8;

/** A fall longer than this crushes him. */
const crushHeight = () => Math.max(180, window.innerHeight * 0.35);

const poses = {
  standing: { scaleX: 1, scaleY: 1, rotate: 0 },
  held: { scaleX: 0.97, scaleY: 1.04, rotate: 5 },
  falling: { scaleX: 0.93, scaleY: 1.08, rotate: 0 },
  landed: { scaleX: [1.1, 0.97, 1], scaleY: [0.84, 1.05, 1], rotate: 0 },
  crushed: { scaleX: [0.6, 1.12, 1], scaleY: [1.7, 0.75, 1], rotate: 0 },
};

export const CyberSnowman: React.FC = () => {
  const { showSnowman, setShowSnowman, effect } = useEnvironment();
  const playing = effect === 'snowball' && showSnowman;
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('standing');
  const [isWiggling, setIsWiggling] = useState(false);
  const [speech, setSpeech] = useState({ text: GREETING, id: 0 });
  const [talking, setTalking] = useState(true);
  const [bubbleOnRight, setBubbleOnRight] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const body = useRef<HTMLDivElement>(null);
  const fall = useRef<ReturnType<typeof animate> | null>(null);
  const grab = useRef<{ px: number; py: number; x: number; y: number; left: number; top: number; width: number } | null>(null);
  const wasDragged = useRef(false);
  const quote = useRef(0);

  const say = useCallback((text: string) => setSpeech((prev) => ({ text, id: prev.id + 1 })), []);

  // Lets the hero make room for him, and starts him fresh each time he is summoned
  useEffect(() => {
    document.documentElement.toggleAttribute('data-snowman', showSnowman);
    if (showSnowman) {
      x.set(0);
      y.set(0);
      setPhase('standing');
      setBubbleOnRight(false);
      say(GREETING);
    }
    return () => {
      fall.current?.stop();
      grab.current = null;
      document.documentElement.removeAttribute('data-snowman');
    };
  }, [showSnowman, say, x, y]);

  // He says his line, then goes quiet until something else happens
  useEffect(() => {
    if (!showSnowman) return;
    setTalking(true);
    const timer = setTimeout(() => setTalking(false), 6000);
    return () => clearTimeout(timer);
  }, [showSnowman, speech.id]);

  useEffect(() => {
    if (phase !== 'crushed') return;
    const timer = setTimeout(() => {
      setPhase('landed');
      say('Good as new! Gently next time? ⛄');
    }, REBUILD_AFTER);
    return () => clearTimeout(timer);
  }, [phase, say]);

  // Snowball fight: he takes hits and answers back
  const knockouts = useRef(0);
  useEffect(() => {
    if (!playing) return;
    knockouts.current = 0;
    let hits = 0;
    say("You'll never hit me! 😜");
    const onHit = (e: Event) => {
      const rect = body.current?.getBoundingClientRect();
      if (rect) setBubbleOnRight(rect.left + rect.width / 2 < window.innerWidth / 2);
      if ((e as CustomEvent<{ knockout: boolean }>).detail.knockout) {
        hits = 0;
        knockouts.current += 1;
        setPhase('crushed');
        say('Okay, okay… good arm. 😵');
        return;
      }
      setIsWiggling(true);
      setTimeout(() => setIsWiggling(false), 600);
      say(HIT_LINES[hits++ % HIT_LINES.length]);
    };
    window.addEventListener('snowman-hit', onHit);
    return () => window.removeEventListener('snowman-hit', onHit);
  }, [playing, say]);

  // ...and keeps hopping about, a little quicker after every knockout
  const down = phase === 'crushed';
  useEffect(() => {
    if (!playing || down) return;
    let timer = 0;
    let run: ReturnType<typeof animate> | undefined;
    let hop: ReturnType<typeof animate> | undefined;
    const move = () => {
      const rect = body.current?.getBoundingClientRect();
      if (rect) {
        const pace = Math.max(0.55, 1 - knockouts.current * 0.12);
        const home = rect.left - x.get();
        const room = window.innerWidth - rect.width - EDGE * 2;
        const span = Math.min(room, 160 + Math.random() * 420);
        const way = Math.random() < 0.5 ? -1 : 1;
        const wanted = rect.left + way * span;
        const left = wanted < EDGE || wanted > EDGE + room ? rect.left - way * span : wanted;
        const target = Math.min(EDGE + room, Math.max(EDGE, left));
        run = animate(x, target - home, { duration: 0.75 * pace, ease: 'easeInOut' });
        hop = animate(y, [0, -30 - Math.random() * 70, 0], { duration: 0.75 * pace, ease: ['easeOut', 'easeIn'] });
        setBubbleOnRight(target + rect.width / 2 < window.innerWidth / 2);
        timer = window.setTimeout(move, (1050 + Math.random() * 500) * pace);
      }
    };
    timer = window.setTimeout(move, 700);
    return () => {
      clearTimeout(timer);
      run?.stop();
      hop?.stop();
      y.set(0);
    };
  }, [playing, down, x, y]);

  // A resized window could leave him out of reach
  useEffect(() => {
    const goHome = () => {
      if (!grab.current) x.set(0);
      setBubbleOnRight(false);
    };
    window.addEventListener('resize', goHome);
    return () => window.removeEventListener('resize', goHome);
  }, [x]);

  const pickUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    wasDragged.current = false;
    if (phase === 'crushed' || e.button !== 0 || !body.current) return;
    fall.current?.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = body.current.getBoundingClientRect();
    grab.current = {
      px: e.clientX,
      py: e.clientY,
      x: x.get(),
      y: y.get(),
      left: rect.left - x.get(),
      top: rect.top - y.get(),
      width: rect.width,
    };
    if (phase === 'falling') {
      wasDragged.current = true;
      setPhase('held');
    }
  };

  const carry = (e: React.PointerEvent) => {
    const g = grab.current;
    if (!g) return;
    const dx = e.clientX - g.px;
    const dy = e.clientY - g.py;
    if (!wasDragged.current) {
      if (Math.hypot(dx, dy) < 6) return;
      wasDragged.current = true;
      setPhase('held');
      say('Whoa! Careful, I bruise easily! 😨');
    }
    const nextX = Math.min(window.innerWidth - g.width - EDGE - g.left, Math.max(EDGE - g.left, g.x + dx));
    x.set(nextX);
    y.set(Math.min(0, Math.max(EDGE - g.top, g.y + dy)));
    setBubbleOnRight(g.left + nextX + g.width / 2 < window.innerWidth / 2);
  };

  const land = (height: number) => {
    if (height >= crushHeight()) {
      setPhase('crushed');
      say('Ouch… I felt that in all three snowballs. 😵');
    } else {
      setPhase('landed');
      say('Phew, nice spot! ⛄');
    }
  };

  const drop = () => {
    if (!grab.current) return;
    grab.current = null;
    if (!wasDragged.current) return;
    const height = -y.get();
    if (reducedMotion || height < 1) {
      y.set(0);
      land(height);
      return;
    }
    setPhase('falling');
    fall.current = animate(y, 0, {
      duration: Math.sqrt((2 * height) / GRAVITY),
      ease: (t) => t * t,
      onComplete: () => land(height),
    });
  };

  const poke = () => {
    // Letting go after a drag also fires a click
    if (wasDragged.current || phase === 'crushed') {
      wasDragged.current = false;
      return;
    }
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 600);
    say(QUOTES[quote.current++ % QUOTES.length]);
  };

  const airborne = phase === 'held' || phase === 'falling';

  return (
    <AnimatePresence>
      {showSnowman && (
        <motion.div
          key="snowman"
          initial={{ opacity: 0, scale: 0.6, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 30 }}
          transition={{ type: 'spring', damping: 15, stiffness: 200 }}
          className="fixed bottom-1 right-16 sm:right-20 z-[14] origin-bottom"
        >
          <motion.div ref={body} data-snowman-phase={phase} style={{ x, y }} className="relative">
            <button
              onClick={() => setShowSnowman(false)}
              className={`absolute -right-3 z-50 w-7 h-7 rounded-full bg-raised border border-ink/25 text-ink-soft hover:text-ink flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform ${
                phase === 'crushed' ? 'top-14' : 'top-0'
              }`}
              title="Dismiss Snowman"
              aria-label="Dismiss snowman"
            >
              <X size={13} />
            </button>

            {/* Speech bubble, on whichever side has room */}
            <motion.div
              key={speech.id}
              role="status"
              initial={{ opacity: 0 }}
              animate={{ opacity: talking ? 1 : 0 }}
              className={`absolute w-36 sm:w-48 p-3 rounded-xl bg-raised border border-ink/25 shadow-2xl pointer-events-none ${phase === 'crushed' ? 'top-20' : 'top-6'} ${
                bubbleOnRight ? 'left-[calc(100%-26px)]' : 'right-[calc(100%-26px)]'
              }`}
            >
              <p className="text-sm leading-snug text-ink">{speech.text}</p>
              <div
                className={`absolute top-4 w-3 h-3 bg-raised border-ink/25 rotate-45 ${
                  bubbleOnRight ? '-left-[7px] border-l border-b' : '-right-[7px] border-r border-t'
                }`}
              />
            </motion.div>

            <motion.button
              type="button"
              onPointerDown={pickUp}
              onPointerMove={carry}
              onPointerUp={drop}
              onPointerCancel={drop}
              onClick={poke}
              animate={isWiggling ? { rotate: [0, -4, 4, -2, 0] } : poses[phase]}
              transition={{ duration: phase === 'crushed' || phase === 'landed' ? 0.4 : 0.2 }}
              style={{ originY: 1 }}
              className={`block touch-none select-none rounded-xl ${
                airborne ? 'cursor-grabbing' : phase === 'crushed' ? 'cursor-default' : 'cursor-grab'
              }`}
              aria-label="Talk to the snowman"
            >
              {phase === 'crushed' ? <CrushedSnowman /> : <SnowmanFigure waving={talking || airborne} scared={airborne} />}
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
