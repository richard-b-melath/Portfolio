import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ChristmasTree } from './ChristmasTree';
import { useEnvironment } from '@/context/EnvironmentContext';
import { heroFigures } from './HeroFigures';

/** Three sides of the same work. Picking one relights the whole site. */
const roles = [
  {
    id: 'orchestrator' as const,
    href: '#projects',
    en: { name: 'The Orchestrator', line: 'Agents that reason, argue and hand work to each other.', cta: 'See the projects', figure: 'A hooded guardian with glowing eyes holding a cube of light, circled by code, brain and chart panels' },
    de: { name: 'Der Dirigent', line: 'Agenten, die denken, diskutieren und Aufgaben weitergeben.', cta: 'Zu den Projekten', figure: 'Ein Wächter mit Kapuze und leuchtenden Augen, der einen Lichtwürfel hält, umkreist von Code-, Gehirn- und Diagrammtafeln' },
  },
  {
    id: 'architect' as const,
    href: '#skills',
    en: { name: 'The Architect', line: 'FastAPI, Docker and MongoDB, built to stay standing.', cta: 'See the toolkit', figure: 'Bastion, a guardian built from interlocking blocks around a lit doorway' },
    de: { name: 'Der Architekt', line: 'FastAPI, Docker und MongoDB, gebaut, um zu halten.', cta: 'Zu den Werkzeugen', figure: 'Bastion, ein Wächter aus verzahnten Blöcken mit erleuchteter Tür' },
  },
  {
    id: 'researcher' as const,
    href: '#featured',
    en: { name: 'The Researcher', line: 'Two co-authored papers and a master’s in Trier.', cta: 'Read the research', figure: 'Lumen, a researcher with a seedling glowing inside a glass helmet' },
    de: { name: 'Der Forscher', line: 'Zwei Publikationen als Koautor und ein Master in Trier.', cta: 'Zur Forschung', figure: 'Lumen, eine Forschungsfigur mit leuchtendem Keimling im Glashelm' },
  },
];

const ease = [0.23, 1, 0.32, 1] as const;

export const HeroSection = () => {
  const { t, language } = useLanguage();
  const [roleId, setRoleId] = useState<keyof typeof heroFigures>('orchestrator');
  const role = roles.find((r) => r.id === roleId) ?? roles[0];

  useEffect(() => {
    document.documentElement.dataset.role = roleId;
  }, [roleId]);

  const Figure = heroFigures[role.id];
  const { showChristmas } = useEnvironment();

  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 160]);
  const figureY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 60]);

  const facts = [1, 2, 3, 4].map((n) => ({
    value: t(`metric.${n}.val`),
    label: t(`metric.${n}.label`),
    desc: t(`metric.${n}.desc`),
  }));

  return (
    <section ref={ref} id="home" className="relative bg-paper overflow-hidden">
      <div className="hero-stage">
        <div className="hero-beam" aria-hidden="true" />

        <h1 className="sr-only">Richard Biju Melath</h1>

        <motion.div style={{ y: nameY }} className="hero-name-back" aria-hidden="true">
          {'RICHARD'.split('').map((letter, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.05 * i, ease }}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </motion.div>

        <motion.div style={{ y: figureY }} className="hero-figure">
          <AnimatePresence>
            {showChristmas &&
              ['hero-tree-left', 'hero-tree-right'].map((side) => (
                <motion.div
                  key={side}
                  className={`hero-tree ${side}`}
                  initial={{ opacity: 0, y: 120 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 120 }}
                  transition={{ duration: 0.7, ease }}
                >
                  <ChristmasTree />
                </motion.div>
              ))}
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div
              key={roleId}
              className="relative h-full"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.6, ease }}
            >
              <Figure label={role[language].figure} />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="hero-floor" aria-hidden="true" />

        <motion.p
          className="hero-name-front"
          aria-hidden="true"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease }}
        >
          Biju Melath
        </motion.p>

        <div className="hero-intro">
          <p className="text-lg font-bold leading-snug">
            {t('hero.subtitle1')}, {t('hero.subtitle2')}
          </p>
          <p className="mt-2 text-base leading-relaxed text-ink-soft max-w-[40ch]">{t('hero.bio')}</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={role.href} className="h-12 px-4 rounded-md btn-primary flex items-center gap-2">
              <span>{role[language].cta}</span>
              <ArrowRight size={17} />
            </a>
            <a
              href={language === 'de' ? '/Resume/Richard_Biju_Melath_Ger.pdf' : '/Resume/Richard_Biju_Melath_Eng.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 px-4 rounded-md btn-secondary flex items-center gap-2"
            >
              <Download size={17} />
              <span>{t('hero.btn.resume')}</span>
            </a>
          </div>
        </div>

        <div className="hero-roles" role="group" aria-label={language === 'de' ? 'Rolle wählen' : 'Choose a role'}>
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              data-role={r.id}
              aria-pressed={r.id === roleId}
              onClick={() => setRoleId(r.id)}
              className="role-button"
            >
              <span className="role-swatch" aria-hidden="true" />
              <span>{r[language].name}</span>
            </button>
          ))}
          <p aria-live="polite" className="mt-3 min-h-[3rem] text-base leading-snug text-ink-soft max-w-[32ch]">
            {role[language].line}
          </p>
        </div>
      </div>

      {/* Career facts, set like a billing block */}
      <dl id="highlights" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
        {facts.map(({ value, label, desc }) => (
          <div key={label}>
            <dt className="text-sm font-bold">{label}</dt>
            <dd>
              <span className="block font-display text-3xl sm:text-4xl leading-none mt-1.5 text-role-bright break-words">{value}</span>
              <span className="block text-sm text-ink-soft mt-2">{desc}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
