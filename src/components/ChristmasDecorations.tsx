import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEnvironment } from '@/context/EnvironmentContext';
import { useLanguage } from '@/context/LanguageContext';

interface Wish {
  title: string;
  text: string;
}

interface GiftBox {
  paper: string;
  shade: string;
  ribbon: string;
  /** Box height inside an 80 by 90 drawing */
  height: number;
  en: Wish;
  de: Wish;
}

const GIFTS: GiftBox[] = [
  {
    paper: '#b8222d', shade: '#7f141d', ribbon: '#f6e7c8', height: 50,
    en: { title: 'Merry Christmas', text: 'Thank you for stopping by. I hope your days are warm, bright and full of good food.' },
    de: { title: 'Frohe Weihnachten', text: 'Danke für deinen Besuch. Ich wünsche dir warme, helle Tage und richtig gutes Essen.' },
  },
  {
    paper: '#f1ead9', shade: '#b9ae97', ribbon: '#b8222d', height: 36,
    en: { title: 'Time to rest', text: 'May your laptop stay closed, your phone stay quiet and your tea stay hot.' },
    de: { title: 'Zeit zum Ausruhen', text: 'Möge dein Laptop zu, dein Handy still und dein Tee heiß bleiben.' },
  },
  {
    paper: '#1f6b4b', shade: '#0f4230', ribbon: '#f2b544', height: 56,
    en: { title: 'Good people', text: 'May you spend the holidays with the ones who make you laugh the loudest.' },
    de: { title: 'Gute Menschen', text: 'Verbring die Feiertage mit denen, die dich am lautesten zum Lachen bringen.' },
  },
  {
    paper: '#f2b544', shade: '#b87a17', ribbon: '#1f6b4b', height: 40,
    en: { title: 'Zero bugs', text: 'May your code run the first time, and may you understand why it did.' },
    de: { title: 'Null Bugs', text: 'Möge dein Code beim ersten Mal laufen, und mögest du verstehen, warum.' },
  },
  {
    paper: '#2747a8', shade: '#152a6b', ribbon: '#f1ead9', height: 47,
    en: { title: 'A brave new year', text: 'May the new year bring you the idea you cannot stop thinking about, and the courage to start it.' },
    de: { title: 'Ein mutiges neues Jahr', text: 'Möge dir das neue Jahr die Idee bringen, die dich nicht loslässt, und den Mut, sie anzufangen.' },
  },
];

const COPY = {
  en: {
    start: 'Merry Christmas! Open a gift',
    progress: (n: number) => `${n} of ${GIFTS.length} gifts opened`,
    done: 'All opened. Merry Christmas!',
    gift: (n: number) => `Gift ${n}`,
    close: 'Close wish',
    remove: 'Take down the decorations',
  },
  de: {
    start: 'Frohe Weihnachten! Öffne ein Geschenk',
    progress: (n: number) => `${n} von ${GIFTS.length} Geschenken geöffnet`,
    done: 'Alles ausgepackt. Frohe Weihnachten!',
    gift: (n: number) => `Geschenk ${n}`,
    close: 'Wunsch schließen',
    remove: 'Dekoration abnehmen',
  },
};

const PARTY = ['#f2b544', '#f1ead9', '#d8323e', '#3fae7c', '#6d8df0'];
const BULBS = ['#ffd27a', '#ff6b5e', '#ffd27a', '#7fe0ae', '#ffd27a'];

/** One loop of pine garland, repeated across the page. */
const Swag = () => {
  const point = (t: number) => ({ x: t * 240, y: 8 + 4 * 46 * t * (1 - t) });
  return (
    <svg viewBox="0 0 240 90" className="block w-[240px] h-[90px] shrink-0 overflow-visible">
      {Array.from({ length: 41 }, (_, i) => {
        const { x, y } = point(i / 40);
        const lean = (i % 5) - 2;
        return (
          <path
            key={i}
            d={`M${x} ${y} l${-7 + lean} -8 M${x} ${y} l${7 + lean} -7 M${x} ${y} l${-8 + lean} 7 M${x} ${y} l${6 + lean} 10 M${x} ${y} l${lean} 12`}
            stroke={['#1d5a3f', '#2a7a55', '#164631'][i % 3]}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        );
      })}
      {BULBS.map((color, i) => {
        const { x, y } = point((i + 0.5) / BULBS.length);
        return (
          <g key={i} className="christmas-bulb" style={{ animationDelay: `${i * -0.7}s` }}>
            <circle cx={x} cy={y + 13} r="15" fill={color} opacity=".22" />
            <path d={`M${x - 2.5} ${y + 4} h5 v4 h-5 Z`} fill="#2b2a32" />
            <path d={`M${x} ${y + 7} q8 7 0 16 q-8 -9 0 -16 Z`} fill={color} />
          </g>
        );
      })}
      {/* Bow where two loops meet */}
      <path d="M0 8 Q-20 -8 -23 6 Q-22 20 0 8 Q20 -8 23 6 Q22 20 0 8 Z" fill="#b8222d" />
      <path d="M0 8 L-11 34 L-3 30 L0 12 L4 30 L12 33 Z" fill="#8f1822" />
      <circle cx="0" cy="8" r="5" fill="#d8323e" />
    </svg>
  );
};

const Burst = ({ colors }: { colors: string[] }) => (
  <>
    {Array.from({ length: 14 }, (_, i) => {
      const angle = Math.PI * (0.12 + (0.76 * i) / 13);
      const reach = 52 + ((i * 29) % 40);
      return (
        <motion.rect
          key={i}
          x={37}
          y={34}
          width={i % 2 ? 6 : 4}
          height={i % 2 ? 6 : 10}
          fill={colors[i % colors.length]}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{ x: -Math.cos(angle) * reach, y: [0, -Math.sin(angle) * reach, 20], rotate: i * 70, opacity: [1, 1, 0] }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      );
    })}
  </>
);

const Gift = ({ gift, open }: { gift: GiftBox; open: boolean }) => {
  const top = 88 - gift.height;
  return (
    <svg viewBox="0 0 80 90" className="block w-full h-auto overflow-visible" aria-hidden="true">
      {open && (
          <path d={`M12 ${top + 4} L16 ${top - 12} L26 ${top - 4} L36 ${top - 16} L46 ${top - 5} L58 ${top - 14} L68 ${top + 4} Z`} fill="#fff8e6" />
      )}
      <path d={`M8 ${top} H72 V88 H8 Z`} fill={gift.paper} />
      <path d={`M54 ${top} H72 V88 H54 Z`} fill={gift.shade} opacity=".7" />
      <path d={`M34 ${top} H46 V88 H34 Z`} fill={gift.ribbon} />
      <motion.g
        initial={false}
        animate={open ? { x: 24, y: 5, rotate: 52 } : { x: 0, y: 0, rotate: 0 }}
        transition={{ type: 'spring', damping: 11, stiffness: 170 }}
      >
        <path d={`M4 ${top - 9} H76 V${top + 4} H4 Z`} fill={gift.paper} />
        <path d={`M4 ${top - 9} H76 V${top - 6} H4 Z`} fill="#fff" opacity=".35" />
        <path d={`M56 ${top - 9} H76 V${top + 4} H56 Z`} fill={gift.shade} opacity=".7" />
        <path d={`M34 ${top - 9} H46 V${top + 4} H34 Z`} fill={gift.ribbon} />
        <path
          d={`M40 ${top - 9} Q20 ${top - 32} 15 ${top - 18} Q16 ${top - 7} 40 ${top - 9} Q60 ${top - 32} 65 ${top - 18} Q64 ${top - 7} 40 ${top - 9} Z`}
          fill={gift.ribbon}
        />
        <circle cx="40" cy={top - 11} r="5" fill={gift.ribbon} stroke="#000" strokeOpacity=".2" strokeWidth="1.5" />
      </motion.g>
      {open && <Burst colors={[gift.paper, gift.ribbon, '#ffd27a']} />}
    </svg>
  );
};

/** Paper shower once every gift has been opened. */
const Finale = () => (
  <div className="fixed inset-0 z-40 overflow-hidden pointer-events-none" aria-hidden="true">
    {Array.from({ length: 44 }, (_, i) => (
      <motion.span
        key={i}
        className="absolute bottom-0 block"
        style={{ left: `${(i * 37) % 100}%`, width: 7 + (i % 3) * 3, height: 12, background: PARTY[i % PARTY.length] }}
        initial={{ y: 20, opacity: 1, rotate: 0 }}
        animate={{ y: [20, -(320 + ((i * 71) % 380)), 40], x: ((i * 53) % 160) - 80, rotate: 360 + i * 40, opacity: [1, 1, 0] }}
        transition={{ duration: 2.6 + (i % 5) * 0.25, delay: (i % 9) * 0.05, ease: 'easeOut' }}
      />
    ))}
  </div>
);

const Decorations = ({ onRemove }: { onRemove: () => void }) => {
  const { language } = useLanguage();
  const copy = COPY[language];
  const still = useReducedMotion();
  const [opened, setOpened] = useState<number[]>([]);
  const [current, setCurrent] = useState<number | null>(null);
  const allOpen = opened.length === GIFTS.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCurrent(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggle = (i: number) => {
    setOpened((prev) => (prev.includes(i) ? prev : [...prev, i]));
    setCurrent((prev) => (prev === i ? null : i));
  };

  const wish = current === null ? null : GIFTS[current][language];

  return (
    <>
      {/* Garland, draped from behind the menu */}
      <motion.div
        initial={{ y: -160 }}
        animate={{ y: 0 }}
        exit={{ y: -160 }}
        transition={{ type: 'spring', damping: 14, stiffness: 90 }}
        className="fixed top-[58px] inset-x-0 z-40 flex justify-center overflow-x-clip pointer-events-none"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }, (_, i) => <Swag key={i} />)}
      </motion.div>

      {/* Gifts, sitting in the snow */}
      <div className="christmas-gifts fixed z-[14] flex items-end">
        {GIFTS.map((gift, i) => (
          <motion.button
            key={gift.paper}
            type="button"
            onClick={() => toggle(i)}
            aria-expanded={current === i}
            aria-label={copy.gift(i + 1)}
            initial={{ y: -500, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', damping: 13, stiffness: 120, delay: 0.25 + i * 0.11 }}
            whileHover={{ rotate: opened.includes(i) ? 0 : [0, -5, 5, -3, 0], transition: { duration: 0.4 } }}
            className="christmas-gift cursor-pointer rounded-md"
          >
            <Gift gift={gift} open={opened.includes(i)} />
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="christmas-status fixed z-40 flex items-center gap-1 rounded-md bg-raised border border-ink/25 pl-3 text-sm font-semibold text-ink"
      >
        <span role="status">{allOpen ? copy.done : opened.length ? copy.progress(opened.length) : copy.start}</span>
        <button
          type="button"
          onClick={onRemove}
          className="w-9 h-9 flex items-center justify-center text-ink-soft hover:text-ink"
          aria-label={copy.remove}
          title={copy.remove}
        >
          <X size={15} />
        </button>
      </motion.div>

      {/* The wish */}
      <AnimatePresence mode="wait">
        {wish && current !== null && (
          <motion.div
            key={current}
            role="status"
            initial={{ opacity: 0, y: 60, scale: 0.5, rotate: -6 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: -1.5 }}
            exit={{ opacity: 0, y: 20, scale: 0.9, transition: { duration: 0.12 } }}
            transition={{ type: 'spring', damping: 14, stiffness: 190 }}
            style={{ '--gift': current } as React.CSSProperties}
            className="christmas-wish fixed z-40 origin-bottom-left rounded-md bg-[#f6efdf] text-[#1c1a1f] p-5 pr-12 shadow-2xl"
          >
            <span className="absolute inset-y-0 left-0 w-1.5 rounded-l-md" style={{ background: GIFTS[current].paper }} />
            <p className="font-display text-3xl font-extrabold leading-none">{wish.title}</p>
            <p className="mt-2.5 text-base leading-snug">{wish.text}</p>
            <p className="mt-3 text-sm font-bold">Richard</p>
            <button
              type="button"
              onClick={() => setCurrent(null)}
              aria-label={copy.close}
              className="absolute top-2 right-2 w-9 h-9 flex items-center justify-center rounded-md hover:bg-black/10"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {allOpen && !still && <Finale />}
    </>
  );
};

export const ChristmasDecorations: React.FC = () => {
  const { showChristmas, setShowChristmas } = useEnvironment();
  return (
    <AnimatePresence>
      {showChristmas && <Decorations key="christmas" onRemove={() => setShowChristmas(false)} />}
    </AnimatePresence>
  );
};
