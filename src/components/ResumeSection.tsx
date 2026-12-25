import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Eye, Plus } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from './SectionHeading';

const experiences = [
  {
    role: 'AI & Software Developer (Part-time)',
    company: 'DotGen.co (Freelance Team)',
    location: 'India',
    period: '03/2026 – 09/2026',
    type: 'Freelance',
    summary: 'Built client websites and AI features as part of a freelance team.',
    highlights: [
      'Delivered two client websites end-to-end; both are live business sites',
      'Gathered client requirements and coordinated delivery within the team',
      'Built LLM features, RAG pipelines and intelligent automation systems',
    ],
    tech: ['LLMs', 'RAG', 'Automation', 'Web Development'],
    de: {
      role: 'KI- & Softwareentwickler (Teilzeit)',
      company: 'DotGen.co (freiberufliches Team)',
      location: 'Indien',
      type: 'Freiberuflich',
      summary: 'Kundenwebsites und KI-Funktionen in einem freiberuflichen Team entwickelt.',
      highlights: [
        'Zwei Kundenwebsites komplett umgesetzt; beide sind live im Einsatz',
        'Kundenanforderungen erhoben und die Umsetzung im Team koordiniert',
        'LLM-Funktionen, RAG-Pipelines und intelligente Automatisierungssysteme entwickelt',
      ],
    },
  },
  {
    role: 'Software Developer',
    company: 'DoctorAssist.ai (Saraswatha Healthcare Research Pvt. Ltd.)',
    location: 'Bangalore, India',
    period: '29/10/2025 – 27/02/2026',
    type: 'Production Role',
    summary: 'Employed as a software developer, building features for the company\'s AI-driven medical software platform.',
    highlights: [
      'Designed and implemented backend services with FastAPI and frontend components with React',
      'Managed application data handling and schemas using MongoDB',
      'Containerized microservices using Docker for scalable and consistent deployment',
      'Contributed to the high-level scalable system architecture design',
    ],
    tech: ['FastAPI', 'Python', 'React', 'MongoDB', 'Docker'],
    de: {
      role: 'Softwareentwickler',
      company: 'DoctorAssist.ai (Saraswatha Healthcare Research Pvt. Ltd.)',
      location: 'Bangalore, Indien',
      type: 'Angestellt',
      summary: 'Als Softwareentwickler angestellt und Funktionen für die KI-gestützte medizinische Softwareplattform des Unternehmens entwickelt.',
      highlights: [
        'Backend-Dienste mit FastAPI und Frontend-Komponenten mit React entworfen und umgesetzt',
        'Anwendungsdaten und Schemas mit MongoDB verwaltet',
        'Microservices mit Docker containerisiert, für skalierbare und einheitliche Deployments',
        'Am Entwurf der skalierbaren Systemarchitektur mitgewirkt',
      ],
    },
  },
  {
    role: 'AI & Automation Intern',
    company: 'Senscript Technologies Pvt. Ltd.',
    location: 'Kochi, India',
    period: '02/06/2025 – 23/10/2025',
    type: 'Enterprise AI Internship',
    summary: 'Engineered document data extraction pipelines and automated email response systems.',
    highlights: [
      'Extracted structured and unstructured data from PDFs using PDFPlumber and Tabula',
      'Built automated email processing system that analyzes incoming emails and generates context responses',
      'Organized extracted business data for downstream processing pipelines',
      'Collaborated with development teams to test and improve automation reliability',
    ],
    tech: ['Python', 'PDFPlumber', 'Tabula', 'NLP', 'Process Automation'],
    de: {
      role: 'Praktikant für KI & Automatisierung',
      company: 'Senscript Technologies Pvt. Ltd.',
      location: 'Kochi, Indien',
      type: 'KI-Praktikum im Unternehmen',
      summary: 'Pipelines zur Datenextraktion aus Dokumenten und automatisierte E-Mail-Antwortsysteme entwickelt.',
      highlights: [
        'Strukturierte und unstrukturierte Daten mit PDFPlumber und Tabula aus PDFs extrahiert',
        'Automatisiertes E-Mail-System entwickelt, das eingehende Nachrichten analysiert und passende Antworten erstellt',
        'Extrahierte Geschäftsdaten für nachgelagerte Pipelines aufbereitet',
        'Gemeinsam mit den Entwicklungsteams die Zuverlässigkeit der Automatisierung getestet und verbessert',
      ],
    },
  },
  {
    role: 'AI Intern',
    company: 'Information Kerala Mission (Govt. of Kerala)',
    location: 'Kerala, India',
    period: '07/08/2024 – 06/01/2025',
    type: 'Government Civic Tech',
    summary: 'Developed an AI-powered conversational chatbot for the state Harithamithram waste management platform.',
    highlights: [
      'Integrated ChatGPT API with structured government databases for context-aware responses',
      'Built conversational features for waste collection schedules, FAQs, and issue reporting',
      'Improved citizen access and interaction with municipal services via conversational AI',
      'Refined prompt safety and response accuracy with the core engineering team',
    ],
    tech: ['Python', 'ChatGPT API', 'LLMs', 'Flask', 'Civic Tech'],
    de: {
      role: 'KI-Praktikant',
      company: 'Information Kerala Mission (Regierung von Kerala)',
      location: 'Kerala, Indien',
      type: 'Digitale Verwaltung',
      summary: 'KI-gestützten Chatbot für die staatliche Abfallwirtschaftsplattform Harithamithram entwickelt.',
      highlights: [
        'ChatGPT API für kontextbezogene Antworten mit strukturierten Behördendatenbanken verbunden',
        'Dialogfunktionen für Abholtermine, häufige Fragen und Störungsmeldungen entwickelt',
        'Bürgern den Zugang zu kommunalen Diensten per KI-Chat erleichtert',
        'Prompt-Sicherheit und Antwortgenauigkeit gemeinsam mit dem Entwicklungsteam verbessert',
      ],
    },
  },
];

const education = [
  {
    degree: 'M.Sc. Data Science',
    institution: 'Universität Trier',
    location: 'Germany',
    period: '01/10/2026 – CURRENT',
    score: 'Master’s Degree',
    highlight: 'Advanced Studies in Data Science & Intelligent Systems',
  },
  {
    degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
    institution: 'Adi Shankara Institute of Engineering and Technology (APJAKTU)',
    location: 'Kalady, India',
    period: '01/08/2021 – 31/05/2025',
    score: 'Final GPA: 8.52 / 10',
    highlight: 'EQF Level 6 • First Class with Distinction',
  },
  {
    degree: 'German Language (B1 in Preparation)',
    institution: 'Little Flower Academy',
    location: 'India',
    period: '02/03/2026 – 28/08/2026',
    score: 'CEFR B1 Target',
    highlight: 'German Language Fluency',
  },
  {
    degree: 'Higher Secondary Certificate (Science Stream)',
    institution: 'Union Higher Secondary School (UHSS) Mambra',
    location: 'Mambra, India',
    period: '2019 – 2021',
    score: 'Final Score: 97.58%',
    highlight: 'Physics, Chemistry, Mathematics, Biology',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Little Flower Convent Higher Secondary School (LFCHSS)',
    location: 'Koratty, India',
    period: '2018 – 2019',
    score: 'Grade: Full A+ (Highest Grade)',
    highlight: 'Full A+ in all subjects',
  },
];

const certifications = [
  'Certificate Course on Artificial Intelligence – Infosys Foundation & ICT Academy (Azure AI)',
  'Generative AI-30 hours Specialization – GPT3 Cloud Innovations',
  'Problem Solving through Programming in C – NPTEL',
  'Fundamentals of Artificial Intelligence – NPTEL',
  'Computer Vision and Image Processing – NPTEL',
  'Matlab Onramp Certification – MathWorks',
  'Computer Vision 101 – Infosys Springboard',
  'Artificial Intelligence Foundation – Infosys Springboard',
];

const cvFiles = [
  { label: 'CV (English)', href: '/Resume/Richard_Biju_Melath_Eng.pdf' },
  { label: 'Lebenslauf (Deutsch)', href: '/Resume/Richard_Biju_Melath_Ger.pdf' },
];

type Tab = 'experience' | 'education' | 'certifications';

const ExperienceTimeline = () => {
  const { language } = useLanguage();
  const [openPeriod, setOpenPeriod] = useState<string | null>(experiences[0].period);
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const jobs = experiences.map(({ de, ...en }) => (language === 'de' ? { ...en, ...de } : en));

  return (
    <ol ref={ref} className="relative pl-8 sm:pl-10">
      <span aria-hidden="true" className="absolute left-[5px] top-3 bottom-6 w-0.5 bg-ink/15" />
      <motion.span aria-hidden="true" style={{ scaleY: drawn }} className="absolute left-[5px] top-3 bottom-6 w-0.5 origin-top bg-role-bright" />

      {jobs.map((job) => {
        const isOpen = job.period === openPeriod;
        const panelId = `job-${job.period.replace(/\W+/g, '')}`;
        return (
          <li key={job.period} className="relative pb-8 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute -left-8 sm:-left-10 top-2.5 h-3 w-3 rounded-full transition-[background-color,box-shadow] duration-300 ${
                isOpen ? 'bg-role-bright shadow-[0_0_0_6px_rgb(var(--role)/0.45)]' : 'bg-[#6b6872]'
              }`}
            />
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenPeriod(isOpen ? null : job.period)}
                className="group w-full flex items-start justify-between gap-4 text-left"
              >
                <span>
                  <span className="block text-xl sm:text-2xl font-bold leading-snug tracking-[-0.01em] text-ink group-hover:text-role-bright transition-colors">{job.role}</span>
                  <span className="mt-1 block text-base font-normal text-ink-soft">{job.company}, {job.location}</span>
                  <span className="mt-0.5 block text-base font-normal text-ink-soft">{job.period}, {job.type}</span>
                </span>
                <Plus size={22} aria-hidden="true" className={`mt-1 shrink-0 text-ink transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-4 text-base leading-relaxed text-ink">{job.summary}</p>
                  <ul className="mt-3 space-y-2 list-disc pl-5 marker:text-role-bright text-base leading-relaxed text-ink-soft">
                    {job.highlights.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="mt-4 text-base font-bold text-ink">{job.tech.join(', ')}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
};

export const ResumeSection = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>('experience');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'experience', label: t('resume.tab.exp') },
    { id: 'education', label: t('resume.tab.edu') },
    { id: 'certifications', label: t('resume.tab.cert') },
  ];

  return (
    <section id="resume" className="relative scroll-mt-11 bg-paper px-4 sm:px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl grid gap-10 lg:gap-16 lg:grid-cols-[21rem_1fr] items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHeading className="lg:text-6xl">{`${t('resume.title1')} ${t('resume.title2')}`}</SectionHeading>

          <div className="mt-7 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {cvFiles.map(({ label, href }) => (
              <div key={href} className="flex gap-2">
                <a href={href} download className="flex-1 h-12 px-4 rounded-md btn-secondary flex items-center gap-2.5">
                  <Download size={17} aria-hidden="true" />
                  {label}
                </a>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${language === 'de' ? 'Vorschau' : 'View'}: ${label}`}
                  className="h-12 w-12 rounded-md btn-secondary flex items-center justify-center"
                >
                  <Eye size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div role="group" aria-label={`${t('resume.title1')} ${t('resume.title2')}`} className="mb-9 flex flex-wrap gap-x-7 gap-y-1">
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`relative py-2.5 text-base font-bold transition-colors ${activeTab === id ? 'text-ink' : 'text-ink-soft hover:text-ink'}`}
              >
                {label}
                {activeTab === id && (
                  <motion.span layoutId="resume-tab" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-role-bright" transition={{ type: 'spring', duration: 0.4, bounce: 0.1 }} />
                )}
              </button>
            ))}
          </div>

          <motion.div key={activeTab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {activeTab === 'experience' && <ExperienceTimeline />}

            {activeTab === 'education' && (
              <ul className="space-y-7">
                {education.map((edu) => (
                  <li key={edu.degree} className="grid gap-x-8 gap-y-1 sm:grid-cols-[1fr_auto]">
                    <div>
                      <h3 className="text-xl font-bold leading-snug text-ink">{edu.degree}</h3>
                      <p className="mt-1 text-base text-ink-soft">{edu.institution}, {edu.location}</p>
                      <p className="text-base text-ink-soft">{edu.highlight}</p>
                    </div>
                    <div className="text-base text-ink-soft sm:text-right">
                      <p className="font-bold text-role-bright">{edu.score}</p>
                      <p>{edu.period}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'certifications' && (
              <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 text-base leading-snug text-ink">
                {certifications.map((cert) => <li key={cert}>{cert}</li>)}
              </ul>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
