import { motion } from 'framer-motion';
import { Brain, Database, Layout, Server } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from './SectionHeading';

/** In the order a request travels: screen, server, model, storage. */
const layers = [
  {
    icon: Layout,
    en: 'Interface',
    de: 'Oberfläche',
    skills: [
      'React.js',
      'JavaScript (ESNext)',
      'TypeScript',
      'HTML5 / CSS3',
      'Tailwind CSS',
      'Vite & Modern Tooling'
    ],
  },
  {
    icon: Server,
    en: 'Backend',
    de: 'Backend',
    skills: [
      'FastAPI (Python)',
      'Flask',
      'Uvicorn Stack',
      'RESTful APIs',
      'Docker Containerization',
      'System Design',
      'Python Automation (PDFPlumber, Tabula)',
      'Microservices Architecture'
    ],
  },
  {
    icon: Brain,
    en: 'AI & Machine Learning',
    de: 'KI & Machine Learning',
    skills: [
      'Large Language Models (LLMs)',
      'Generative AI & RAG',
      'Conversational AI',
      'Deep Learning',
      'Machine Learning',
      'Multi-Agent Systems',
      'Prompt Engineering',
      'Gemini & ChatGPT APIs',
      'NLP (Natural Language Processing)'
    ],
  },
  {
    icon: Database,
    en: 'Data & Cloud',
    de: 'Daten & Cloud',
    skills: [
      'MongoDB (NoSQL)',
      'PostgreSQL',
      'MySQL',
      'Google Cloud Platform (GCP)',
      'Git & GitHub / GitLab',
      'Linux / Bash Scripting'
    ],
  },
];

const languages = [
  { name: 'English', level: 'C1 Proficient / B2 Working' },
  { name: 'German', level: 'A2 (B1 in Preparation)' },
  { name: 'Malayalam', level: 'Native / Mother Tongue' },
];

export const SkillsSection = () => {
  const { t, language } = useLanguage();

  return (
    <section id="skills" className="scene relative px-4 sm:px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{`${t('skills.title1')} ${t('skills.title2')}`}</SectionHeading>

        {/* The four layers on one wire, with a request running through them */}
        <div className="skill-wire relative mt-12">
          <motion.span
            aria-hidden="true"
            className="skill-line"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="skill-pulse" />
          </motion.span>
          <ul className="grid gap-9 lg:gap-0 lg:grid-cols-4">
            {layers.map(({ icon: Icon, skills, ...names }, i) => (
              <motion.li
                key={names.en}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
                className="relative pl-20 lg:pl-0 lg:pr-8"
              >
                <span className="skill-node" style={{ animationDelay: `${i * 1.5}s` }}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="lg:mt-6 font-display text-3xl leading-none text-ink">{names[language]}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 lg:block lg:space-y-1.5 text-base leading-snug text-ink-soft">
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </motion.li>
            ))}
          </ul>
        </div>

        <h3 className="sr-only">{t('skills.lang.title')}</h3>
        <dl className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-x-0 lg:grid-cols-4">
          {languages.map(({ name, level }) => (
            <div key={name}>
              <dt className="font-display text-3xl leading-none text-ink">{name}</dt>
              <dd className="mt-1.5 text-base text-ink-soft">{level}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
