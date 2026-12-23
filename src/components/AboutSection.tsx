import { motion } from 'framer-motion';
import { 
  Brain, 
  Server, 
  BookOpen, 
  Sparkles, 
  GraduationCap, 
  Terminal, 
  ShieldCheck, 
  ArrowUpRight,
  Cpu
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const AboutSection = () => {
  const { language, t } = useLanguage();

  const corePillars = [
    {
      icon: Server,
      title: language === 'de' ? 'Skalierbare Backend-Systeme' : 'Scalable Backend Systems',
      description: language === 'de'
        ? 'FastAPI-Microservices, Docker-Containerisierung, asynchrone Endpunkte und robuste Datenarchitekturen mit MongoDB und SQL.'
        : 'FastAPI microservices, Docker containerization, asynchronous endpoints, and resilient data modeling with MongoDB and SQL.',
    },
    {
      icon: Brain,
      title: language === 'de' ? 'Agentic AI & LLM-Systeme' : 'Agentic AI & LLM Systems',
      description: language === 'de'
        ? 'Multi-Agenten-Reasoning, kontextsensitive RAG-Pipelines und produktive Sprachmodell-Integrationen mit strukturierter Evaluierung.'
        : 'Multi-agent reasoning simulations, context-aware RAG pipelines, and production LLM integrations with structured evaluation.',
    },
    {
      icon: BookOpen,
      title: language === 'de' ? 'Wissenschaftliche Forschung' : 'Scientific Research',
      description: language === 'de'
        ? 'Koautor begutachteter Veröffentlichungen in Deep Learning & Robotik (IEEE & IJISAE); Masterstudium Data Science an der Uni Trier.'
        : 'Co-author of peer-reviewed research in deep learning and robotics indexed in IEEE and IJISAE; pursuing M.Sc. Data Science.',
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 relative scene">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl leading-[0.9] font-display text-ink uppercase">
            {t('about.title1')} <span>{t('about.title2')}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-soft leading-relaxed font-sans max-w-2xl">
            {t('about.desc')}
          </p>
        </motion.div>

        {/* Clean Executive Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left Column: Clean Minimalist Portrait & Quick Ident (lg:col-span-4) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-4 flex flex-col"
          >
            <div className="panel p-5 sm:p-6 rounded-2xl h-full flex flex-col justify-between relative group">
              <div className="flex-1 flex flex-col">
                {/* Telemetry Header */}
                <div className="flex items-center justify-between mb-4 text-xs ">
                  <div className="flex items-center gap-2 text-ink">
                    <span className="w-2 h-2 rounded-full bg-ink animate-pulse" />
                    <span>TRIER, GERMANY</span>
                  </div>
                  <span className="text-ink-soft">M.SC. DATA SCIENCE</span>
                </div>

                {/* Compact portrait with name below */}
                <div className="flex-1 flex flex-col items-center justify-center py-4 text-center">
                  <div className="w-56 sm:w-64 max-w-full aspect-[4/5] rounded-xl overflow-hidden bg-white border border-ink/20">
                    <img
                      src="/richard_portrait.jpg"
                      alt="Richard Biju Melath"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 text-sm font-bold text-ink tracking-tight">
                    Richard Biju Melath
                  </div>
                  <div className="text-xs text-ink font-sans mt-0.5">
                    Agentic AI Specialist & Systems Engineer
                  </div>
                </div>
              </div>

              {/* Status & Focus Tags */}
              <div className="mt-4 pt-3.5 border-t border-ink/15 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-ink-soft">
                  <span>Current Status:</span>
                  <span className="text-ink font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Open to AI & Dev Roles
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-ink/[0.06] text-ink border border-ink/15">
                    Agentic AI
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-ink/[0.06] text-ink border border-ink/15">
                    LLMs & RAG
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-ink/[0.06] text-ink border border-ink/15">
                    FastAPI
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Executive Narrative & Core Value Indicators (lg:col-span-8) */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
            
            {/* Executive Narrative Dossier */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              viewport={{ once: true }}
              className="panel p-6 sm:p-7 rounded-2xl relative group flex-1 flex flex-col justify-between"
            >
              <div>
                {/* Dossier Header */}
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-ink/15">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-ink/[0.06] border border-ink/15 flex items-center justify-center text-ink">
                      <Sparkles size={14} />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-ink tracking-tight">
                        {t('about.profile.title')}
                      </h3>
                      <p className="text-xs text-ink-soft ">
                        {t('about.profile.sub')}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-ink bg-ink/[0.06] border border-ink/15 px-2.5 py-0.5 rounded-full">
                    PRODUCTION & RESEARCH
                  </span>
                </div>

                {/* Clean, High-Legibility Narrative */}
                <div className="space-y-3.5 text-ink text-sm leading-relaxed font-sans">
                  <p>{t('about.p1')}</p>
                  <p>{t('about.p2')}</p>
                </div>
              </div>

              {/* 3 Key Value Indicator Cards - Crisp & Spacious */}
              <div className="mt-6 pt-5 border-t border-ink/15 grid grid-cols-1 sm:grid-cols-3 gap-3 ">
                {/* Badge 1: Specialization (Elevated from old "Focus") */}
                <div className="p-3.5 rounded-xl bg-ink/[0.06] border border-ink/15 hover:border-ink/20 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-ink-soft uppercase">
                      {t('about.badge1.title')}
                    </span>
                    <Cpu size={12} className="text-ink-soft" />
                  </div>
                  <div className="text-sm font-bold text-ink mt-1">
                    {t('about.badge1.val')}
                  </div>
                  <div className="text-xs text-ink-soft mt-0.5 font-sans">
                    {t('about.badge1.sub')}
                  </div>
                </div>

                {/* Badge 2: Research */}
                <div className="p-3.5 rounded-xl bg-ink/[0.06] border border-ink/15 hover:border-ink/20 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-ink-soft uppercase">
                      {t('about.badge2.title')}
                    </span>
                    <BookOpen size={12} className="text-ink-soft" />
                  </div>
                  <div className="text-sm font-bold text-ink mt-1">
                    {t('about.badge2.val')}
                  </div>
                  <div className="text-xs text-ink-soft mt-0.5 font-sans">
                    {t('about.badge2.sub')}
                  </div>
                </div>

                {/* Badge 3: Academic Focus */}
                <div className="p-3.5 rounded-xl bg-ink/[0.06] border border-ink/15 hover:border-ink/20 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-ink-soft uppercase">
                      {t('about.badge3.title')}
                    </span>
                    <GraduationCap size={12} className="text-ink-soft" />
                  </div>
                  <div className="text-sm font-bold text-ink mt-1">
                    {t('about.badge3.val')}
                  </div>
                  <div className="text-xs text-ink-soft mt-0.5 font-sans">
                    {t('about.badge3.sub')}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Dual Highlights: Live Production Role & Academic Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* DoctorAssist.ai Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="panel panel-hover p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase text-ink-soft">
                      {t('about.role.label')}
                    </span>
                    <span className="text-xs text-ink-soft">10/2025 – 02/2026</span>
                  </div>

                  <h4 className="text-base font-bold text-ink ">
                    DoctorAssist.ai
                  </h4>
                  <p className="text-xs text-ink-soft mt-0.5">
                    Saraswatha Healthcare Research • Bangalore
                  </p>

                  <p className="mt-2.5 text-sm text-ink leading-relaxed font-sans">
                    {t('about.role.desc')}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-ink/15 flex items-center justify-between text-xs text-ink-soft ">
                  <span className="flex items-center gap-1.5 text-xs">
                    <ShieldCheck size={13} className="text-ink" />
                    {t('metric.1.label')}
                  </span>
                  <a 
                    href="#resume" 
                    className="text-ink hover:underline flex items-center gap-1 text-xs font-medium"
                  >
                    {t('about.role.link')} <ArrowUpRight size={12} />
                  </a>
                </div>
              </motion.div>

              {/* Academic Credentials Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                viewport={{ once: true }}
                className="panel panel-hover p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-ink/[0.06] border border-ink/15 flex items-center justify-center text-ink shrink-0">
                      <GraduationCap size={15} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-ink ">
                        {t('about.edu.title')}
                      </h4>
                      <p className="text-xs text-ink-soft mt-0.5 font-sans">
                        {t('about.edu.desc')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 text-sm text-ink font-sans leading-relaxed">
                    Advanced research in high-dimensional data analysis, autonomous agents, and deep neural architectures.
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-ink/15 flex items-center justify-between text-xs ">
                  <span className="text-paper bg-ink px-2 py-0.5 rounded font-semibold text-xs">
                    B.Tech CGPA: 8.52
                  </span>
                  <span className="text-ink-soft text-xs">
                    Trier, Germany
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 3 Core Capability Pillars - Clean, Spacious & Uncongested */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {corePillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="panel panel-hover p-5 rounded-xl group relative "
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-ink/[0.06] border border-ink/15 flex items-center justify-center text-ink group-hover:scale-105 transition-transform">
                    <Icon size={15} />
                  </div>
                </div>
                <h3 className="font-bold text-sm text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed font-sans">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

