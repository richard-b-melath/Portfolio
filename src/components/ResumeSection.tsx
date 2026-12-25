import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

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

export const ResumeSection = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'certifications'>('experience');

  return (
    <section id="resume" className="py-14 px-4 sm:px-6 relative scene">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[0.9] font-display text-ink uppercase">
            {t('resume.title1')} <span>{t('resume.title2')}</span>
          </h2>

          {/* CV downloads, English and German */}
          <div className="grid gap-2 shrink-0">
            {cvFiles.map(({ label, href }) => (
              <div key={href} className="flex items-center gap-2">
                <a
                  href={href}
                  download
                  className="flex-1 h-10 px-4 rounded-lg bg-ink text-paper font-semibold text-sm flex items-center gap-2 hover:bg-role-bright transition-colors"
                >
                  <Download size={14} />
                  {label}
                </a>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${language === 'de' ? 'Vorschau' : 'View'}: ${label}`}
                  className="h-10 w-10 rounded-lg border border-ink/20 hover:bg-ink/10 text-ink flex items-center justify-center transition-colors"
                >
                  <Eye size={15} />
                </a>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-2 mb-5 text-xs">
          <button
            onClick={() => setActiveTab('experience')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'experience'
                ? 'bg-ink text-paper font-semibold'
                : 'bg-raised border border-ink/35 text-ink-soft hover:text-ink'
            }`}
          >
            {t('resume.tab.exp')} ({experiences.length})
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'education'
                ? 'bg-ink text-paper font-semibold'
                : 'bg-raised border border-ink/35 text-ink-soft hover:text-ink'
            }`}
          >
            {t('resume.tab.edu')} ({education.length})
          </button>
          <button
            onClick={() => setActiveTab('certifications')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'certifications'
                ? 'bg-ink text-paper font-semibold'
                : 'bg-raised border border-ink/35 text-ink-soft hover:text-ink'
            }`}
          >
            {t('resume.tab.cert')} ({certifications.length})
          </button>
        </div>

        {/* Tab 1: one row per job; opening a row shows the details */}
        {activeTab === 'experience' && (
          <div className="panel rounded-xl divide-y divide-ink/15">
            {experiences.map(({ de, ...en }) => (language === 'de' ? { ...en, ...de } : en)).map((exp, index) => (
              <details key={exp.period} open={index === 0} className="group">
                <summary className="flex items-start gap-4 p-4 sm:px-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 min-w-0 grid gap-x-6 gap-y-1 md:grid-cols-[1fr_auto]">
                    <span>
                      <span className="block text-base font-bold text-ink leading-snug">{exp.role}</span>
                      <span className="block text-sm text-ink-soft">{exp.company}, {exp.location}</span>
                    </span>
                    <span className="text-sm text-ink-soft md:text-right">
                      <span className="block">{exp.period}</span>
                      <span className="hidden md:block">{exp.type}</span>
                    </span>
                  </span>
                  <ChevronDown size={18} className="mt-0.5 shrink-0 text-ink-soft transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                </summary>

                <div className="px-4 sm:px-5 pb-5">
                  <p className="text-sm text-ink leading-relaxed max-w-3xl">{exp.summary}</p>
                  <ul className="mt-3 grid gap-x-8 gap-y-2 md:grid-cols-2">
                    {exp.highlights.map((item) => (
                      <li key={item} className="text-sm text-ink-soft flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-ink shrink-0 mt-[3px]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-ink">{exp.tech.join(' · ')}</p>
                </div>
              </details>
            ))}
          </div>
        )}

        {/* Tab 2: Education List */}
        {activeTab === 'education' && (
          <ul className="panel rounded-xl divide-y divide-ink/15">
            {education.map((edu) => (
              <li key={edu.degree} className="p-4 sm:px-5 grid gap-x-6 gap-y-1 md:grid-cols-[1fr_auto]">
                <div>
                  <h3 className="text-base font-bold text-ink leading-snug">{edu.degree}</h3>
                  <p className="text-sm text-ink-soft">{edu.institution}, {edu.location}</p>
                  <p className="text-sm text-ink-soft">{edu.highlight}</p>
                </div>
                <div className="text-sm text-ink-soft md:text-right">
                  <p>{edu.period}</p>
                  <p className="font-semibold text-ink">{edu.score}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Tab 3: Certifications */}
        {activeTab === 'certifications' && (
          <ul className="panel p-5 rounded-xl grid gap-x-8 gap-y-3 md:grid-cols-2 text-sm text-ink">
            {certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
