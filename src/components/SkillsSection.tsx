import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const skillCategories = [
  {
    title: 'Artificial Intelligence & Machine Learning',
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
    title: 'Backend Engineering & Architecture',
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
    title: 'Databases & Cloud Infrastructure',
    skills: [
      'MongoDB (NoSQL)',
      'PostgreSQL',
      'MySQL',
      'Google Cloud Platform (GCP)',
      'Git & GitHub / GitLab',
      'Linux / Bash Scripting'
    ],
  },
  {
    title: 'Frontend & Interactive Web',
    skills: [
      'React.js',
      'JavaScript (ESNext)',
      'TypeScript',
      'HTML5 / CSS3',
      'Tailwind CSS',
      'Vite & Modern Tooling'
    ],
  },
];

const languages = [
  { name: 'English', level: 'C1 Proficient / B2 Working' },
  { name: 'German', level: 'A2 (B1 in Preparation)' },
  { name: 'Malayalam', level: 'Native / Mother Tongue' },
];

export const SkillsSection = () => {
  const { t } = useLanguage();

  const rows = [
    ...skillCategories,
    { title: t('skills.lang.title'), skills: languages.map(({ name, level }) => `${name}: ${level}`) },
  ];

  return (
    <section id="skills" className="py-14 px-4 sm:px-6 relative scene">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[0.9] font-display text-ink uppercase">
          {t('skills.title1')} {t('skills.title2')}
        </h2>

        <dl className="mt-8 border-b border-ink/15">
          {rows.map(({ title, skills }) => (
            <div key={title} className="grid gap-x-8 gap-y-1.5 py-4 border-t border-ink/15 md:grid-cols-[18rem_1fr]">
              <dt className="font-bold leading-snug text-ink">{title}</dt>
              <dd className="text-sm leading-relaxed text-ink-soft">{skills.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
};
