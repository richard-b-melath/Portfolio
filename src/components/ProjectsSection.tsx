import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, X, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from './SectionHeading';

export interface ProjectItem {
  id: string;
  code: string;
  /** Short name for the large list */
  name: string;
  title: string;
  subtitle: string;
  category: 'AI & Multi-Agent' | 'Production & Backends' | 'Web Applications';
  badge: string;
  image: string;
  description: string;
  architecture: string[];
  tech: string[];
  metrics: string[];
  github?: string;
  live?: string;
}

const projects: ProjectItem[] = [
  {
    id: 'courtroom-ai',
    name: 'AI Courtroom',
    code: 'SYS-01',
    title: 'AI Courtroom Simulation (LegalTech Multi-Agent)',
    subtitle: 'Multi-Agent Autonomous Legal Sandbox & Case Reasoning',
    category: 'AI & Multi-Agent',
    badge: 'Codex Hackathon Build',
    image: '/courtroom-ai.svg',
    description: 'Developed at the Codex Community Hackathon (Kochi) to make legal understanding intuitive. Analyzes case documents and simulates courtroom dynamics with autonomous agents acting as judge, lawyers, and witnesses generating arguments and case summaries.',
    architecture: [
      'Document intelligence engine parsing legal briefs into facts, parties, and claims',
      'Multi-agent roleplay orchestration (Judge, Defense, Prosecution, Witnesses)',
      'Interactive AI courtroom sandbox providing legal reasoning visualization',
    ],
    tech: ['Python', 'Multi-Agent Systems', 'LLM Prompt Engineering', 'NLP', 'FastAPI'],
    metrics: ['Autonomous Multi-Agent', 'Hackathon Finalist Platform', 'Document Parsing'],
    github: 'https://github.com/richard-b-melath',
  },
  {
    id: 'shankarani',
    name: 'Shankarani',
    code: 'SYS-02',
    title: 'Shankarani – Campus Digital Assistant',
    subtitle: 'Dynamic Web-Scraping & Institutional RAG Assistant',
    category: 'AI & Multi-Agent',
    badge: 'Certificate of Appreciation',
    image: '/shankarani1.jpg',
    description: 'Built an AI assistant for Adi Shankara Institute that dynamically extracts website circulars and indexes academic updates to answer thousands of student inquiries in real time. The project inspired the formation of DotGen, an early-stage AI venture.',
    architecture: [
      'Automated web-scraping daemon continuously syncing official announcements',
      'Contextual LLM retrieval engine answering campus circulars and exam schedules',
      'Seamless integration into university digital portals with conversational fallback',
    ],
    tech: ['Python', 'Web Scraping', 'ChatGPT API', 'NLP', 'React', 'HTML5/JS'],
    metrics: ['Institutional Appreciation', 'Sparked DotGen AI Venture', 'Active Campus Adoption'],
    live: 'https://www.adishankara.ac.in/',
  },
  {
    id: 'harithamithram',
    name: 'HarithaMithram',
    code: 'SYS-03',
    title: 'HarithaMithram AI Sanitation Assistant',
    subtitle: 'Statewide Municipal Civic Bot – Information Kerala Mission',
    category: 'AI & Multi-Agent',
    badge: 'Govt. of Kerala Civic Tech',
    image: '/harithamithram1.jpg',
    description: 'Developed for the Information Kerala Mission government platform. An intelligent chatbot assisting citizens and municipal personnel with waste collection schedules, FAQs, and automated civic grievance registration using ChatGPT and Gemini APIs.',
    architecture: [
      'Integrated ChatGPT API with structured government databases for context-aware replies',
      'Citizen grievance conversational registration and automated ticket routing',
      'Custom prompt guardrails tailored for regional civic terminologies',
    ],
    tech: ['Python', 'ChatGPT API', 'Gemini', 'LLMs', 'Flask', 'Prompt Tuning'],
    metrics: ['Statewide Gov Deployment', 'Automated Issue Reporting', 'Fine-Tuned LLM Pipeline'],
  },
  {
    id: 'sustainability',
    name: 'Sustainability Analyser',
    code: 'SYS-04',
    title: 'Project Sustainability Analyser',
    subtitle: 'IBM Watsonx Environmental Mitigation Platform',
    category: 'Production & Backends',
    badge: 'IBM Watsonx Hackathon',
    image: '/ibm1.jpg',
    description: 'Developed using Flask and IBM Watson foundation tools to analyze enterprise initiatives against environmental benchmarks, predicting ecological sustainability risks and recommending greener product alternatives.',
    architecture: [
      'IBM Watsonx prompt orchestration evaluating lifecycle carbon metrics',
      'Flask REST backend computing predictive project sustainability scores',
      'Actionable recommendations database recommending eco-friendly engineering materials',
    ],
    tech: ['GenAI', 'Python', 'Flask', 'IBM Watsonx', 'Prompt Engineering'],
    metrics: ['Shortlisted for IBM Hackathon', 'Automated Eco Recommendations', 'GenAI Impact Scoring'],
    github: 'https://github.com/richard-b-melath/VOXIA',
  },
  {
    id: 'brahma25',
    name: 'Brahma25 & Prayag24',
    code: 'SYS-05',
    title: 'Brahma25 & Prayag24 Web Experiences',
    subtitle: 'High-Traffic National Festival Platforms',
    category: 'Web Applications',
    badge: 'National Inter-College Techfest',
    image: '/prayag24.jpg',
    description: 'Designed and launched the official platforms brahma25.live and Prayag24 for the national-level inter-college technical and cultural festivals organized by ASIET, handling high concurrent attendee traffic and live schedules.',
    architecture: [
      'High-performance React & Tailwind component hierarchy with sub-second page loads',
      'Mobile-first responsive layouts supporting multi-track event schedules',
      'Interactive timelines, countdown feeds, and attendee registration forms',
    ],
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'REST APIs'],
    metrics: ['Thousands of Concurrent Visits', 'National Techfest Portal', 'Zero-Downtime Peak Traffic'],
  },
];

export const ProjectsSection = () => {
  const { t, language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeId, setActiveId] = useState(projects[0].id);
  const active = projects.find((p) => p.id === activeId) ?? projects[0];
  const detailsLabel = language === 'de' ? 'Details ansehen' : 'See the details';

  useEffect(() => {
    if (!selectedProject) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedProject]);

  return (
    <section id="projects" className="scene relative py-16 lg:py-24">
      <div className="px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{`${t('projects.title1')} ${t('projects.title2')}`}</SectionHeading>

        {/* Large screens: point at a name and the stage changes */}
        <div className="mt-10 hidden lg:grid grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] gap-14 items-start">
          <ul>
            {projects.map((project) => {
              const isActive = project.id === active.id;
              return (
                <li key={project.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="project-marker"
                      aria-hidden="true"
                      className="absolute left-0 top-[18%] h-[64%] w-5 bg-role [clip-path:polygon(45%_0,100%_0,55%_100%,0_100%)]"
                      transition={{ type: 'spring', duration: 0.45, bounce: 0.12 }}
                    />
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(project.id)}
                    onFocus={() => setActiveId(project.id)}
                    onClick={() => setSelectedProject(project)}
                    className={`block w-full py-3 text-left font-display uppercase text-5xl xl:text-[3.6rem] leading-[0.95] transition-[color,transform] duration-300 ease-out ${
                      isActive ? 'text-ink translate-x-9' : 'text-ink/40'
                    }`}
                  >
                    {project.name}
                  </button>
                </li>
              );
            })}
          </ul>

          <div>
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-raised">
              <AnimatePresence initial={false}>
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ clipPath: 'polygon(0% 0%, 0% 0%, -40% 100%, -40% 100%)', scale: 1.08 }}
                  animate={{ clipPath: 'polygon(0% 0%, 140% 0%, 100% 100%, -40% 100%)', scale: 1 }}
                  exit={{ opacity: 0.99 }}
                  transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
                />
              </AnimatePresence>
            </div>
            <motion.div key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 }} className="mt-5 min-h-[9.5rem]">
              <p className="font-bold text-role-bright">{active.badge}</p>
              <p className="mt-1.5 text-base leading-relaxed text-ink-soft line-clamp-3">{active.description}</p>
              <div className="mt-3 flex items-center gap-5 font-bold text-ink">
                <button type="button" onClick={() => setSelectedProject(active)} className="py-1 inline-flex items-center gap-2 hover:text-role-bright">
                  {detailsLabel}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
                {active.live && (
                  <a href={active.live} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-role-bright">{t('projects.btn.live')}</a>
                )}
                {active.github && (
                  <a href={active.github} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-role-bright">GitHub</a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      </div>

      {/* Phones and tablets: swipe sideways */}
      <ul className="project-rail lg:hidden mt-8 flex gap-4 overflow-x-auto px-4 sm:px-6 pb-2 snap-x snap-mandatory scroll-px-4 sm:scroll-px-6">
        {projects.map((project) => (
          <li key={project.id} className="snap-start shrink-0 w-[82vw] max-w-[24rem]">
            <button type="button" onClick={() => setSelectedProject(project)} className="flex flex-col w-full h-full text-left rounded-2xl overflow-hidden bg-raised press">
              <img src={project.image} alt="" loading="lazy" className="w-full aspect-[16/10] object-cover" />
              <span className="flex-1 flex flex-col p-5">
                <span className="text-sm font-bold text-role-bright">{project.badge}</span>
                <span className="mt-1.5 font-display uppercase text-4xl leading-[0.95] text-ink">{project.name}</span>
                <span className="mt-2.5 text-base leading-relaxed text-ink-soft line-clamp-3">{project.description}</span>
                <span className="mt-auto pt-4 inline-flex items-center gap-2 font-bold text-ink">
                  {detailsLabel}
                  <ArrowRight size={17} aria-hidden="true" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Details window. Rendered on the body so the menu bar cannot cover it. */}
      {createPortal(
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              className="bg-paper max-w-xl w-full max-h-[88vh] overflow-y-auto rounded-2xl p-5 sm:p-6 border border-ink/15 relative shadow-2xl"
            >
              <button
                onClick={() => setSelectedProject(null)}
                autoFocus
                aria-label={language === 'de' ? 'Schließen' : 'Close'}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-ink/[0.06] hover:bg-ink hover:text-paper text-ink transition-colors"
              >
                <X size={15} />
              </button>

              <div className="flex items-center gap-2 mb-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-ink text-paper font-semibold text-xs">
                  {selectedProject.code}
                </span>
                <span className="text-ink-soft">• {selectedProject.badge}</span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-ink">
                {selectedProject.title}
              </h3>
              <p className="text-xs text-ink-soft mt-0.5">{selectedProject.subtitle}</p>

              <div className="mt-4 rounded-lg overflow-hidden aspect-video border border-ink/15 bg-paper">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h4 className="text-xs uppercase text-ink-soft mb-1.5">
                    Overview
                  </h4>
                  <p className="text-sm text-ink leading-relaxed font-sans">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase text-ink-soft mb-2">
                    Key Architecture Details
                  </h4>
                  <ul className="space-y-1.5 font-sans">
                    {selectedProject.architecture.map((item, idx) => (
                      <li key={idx} className="text-xs text-ink flex items-start gap-2">
                        <CheckCircle2 size={13} className="text-ink shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs uppercase text-ink-soft mb-2">
                    Stack Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-xs rounded bg-ink/[0.06] text-ink border border-ink/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-ink/15 flex items-center justify-end gap-2.5">
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-ink text-paper font-semibold text-xs flex items-center gap-1.5 hover:bg-role-bright"
                    >
                      <span>Live Site</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg border border-ink/15 bg-ink/[0.06] text-ink text-xs flex items-center gap-1.5 hover:bg-ink/10"
                    >
                      <Github size={13} />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </section>
  );
};
