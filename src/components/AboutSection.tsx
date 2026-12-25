import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const Word = ({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

/** A statement that lights up word by word as it is scrolled past. */
const LitText = ({ text }: { text: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 58%'] });
  const words = text.split(' ');

  return (
    <p ref={ref} className="text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold leading-[1.25] sm:leading-[1.25] lg:leading-[1.2] tracking-[-0.015em] text-ink">
      {still
        ? text
        : words.map((word, i) => (
            <Word key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {word}
            </Word>
          ))}
    </p>
  );
};

export const AboutSection = () => {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['-5%', '5%']);

  return (
    <section ref={ref} id="about" className="scene relative px-4 sm:px-6 py-20 lg:py-28">
      <h2 className="sr-only">{`${t('about.title1')} ${t('about.title2')}`}</h2>
      <div className="mx-auto max-w-6xl grid gap-10 lg:gap-16 md:grid-cols-[1fr_17rem] lg:grid-cols-[1fr_21rem] items-center">
        <div>
          <LitText text={t('about.p1')} />
          <p className="mt-7 max-w-[58ch] text-base sm:text-lg leading-relaxed text-ink-soft">{t('about.p2')}</p>
          <p className="mt-7 inline-flex items-center gap-3 text-base font-bold text-ink">
            <span className="open-light" aria-hidden="true" />
            {language === 'de' ? 'Offen für KI- und Entwicklerstellen' : 'Open to AI and developer roles'}
          </p>
        </div>

        {/* The outer box is what gets observed: a fully clipped element never counts as in view */}
        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.25 }}
          className="order-first md:order-none w-44 sm:w-56 md:w-full"
        >
        <motion.div
          variants={{
            hidden: { clipPath: 'polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)' },
            shown: { clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)' },
          }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
          className="aspect-[4/5] overflow-hidden rounded-2xl bg-white"
        >
          <motion.img src="/richard_portrait.jpg" alt="Richard Biju Melath" style={{ y: drift, scale: 1.12 }} className="w-full h-full object-cover" />
        </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
