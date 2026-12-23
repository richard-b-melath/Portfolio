import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { FeaturedSection } from '@/components/FeaturedSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ResumeSection } from '@/components/ResumeSection';
import { ContactSection } from '@/components/ContactSection';
import { BusinessCardModal } from '@/components/BusinessCardModal';
import { FuturisticHud } from '@/components/FuturisticHud';
import { HudTerminalModal } from '@/components/HudTerminalModal';
import { CyberSnowman } from '@/components/CyberSnowman';
import { Effects } from '@/components/effects';
import { WeatherCanvas } from '@/components/WeatherCanvas';
import { ChristmasDecorations } from '@/components/ChristmasDecorations';
import { useLanguage } from '@/context/LanguageContext';
import { CreditCard, ArrowUp, Github, Linkedin, Mail, Twitter, Terminal } from 'lucide-react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';

const socials = [
  { label: 'GitHub', href: 'https://github.com/richard-b-melath', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/richardbmelath/', icon: Linkedin },
  { label: 'X (Twitter)', href: 'https://x.com/RicharBMelath', icon: Twitter },
  { label: 'Email', href: 'mailto:richardbmelath@gmail.com', icon: Mail },
];

const footerLinks = [
  { key: 'nav.home', href: '#home' },
  { key: 'nav.about', href: '#about' },
  { key: 'nav.research', href: '#featured' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.skills', href: '#skills' },
  { key: 'nav.experience', href: '#resume' },
  { key: 'nav.contact', href: '#contact' },
];

const Index = () => {
  const { t, language } = useLanguage();
  const [isBusinessCardOpen, setIsBusinessCardOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [showFloatingActions, setShowFloatingActions] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      setShowFloatingActions(window.scrollY > 400);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        // Let people type these characters in form fields; the terminal's own input still toggles
        const target = e.target as HTMLElement;
        const isTextField = target.matches?.('input, textarea, [contenteditable="true"]');
        if (isTextField && !target.closest('[data-terminal]')) return;
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateFromTerminal = (sectionId: string) => {
    setIsTerminalOpen(false);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-paper text-ink relative overflow-x-hidden">
      {/* Global Atmospheric Weather Canvas (Winter Snowfall / Cyber Rain / Radiant Sunny) */}
      <WeatherCanvas />
      <CyberSnowman />

      {/* Festive Holiday Christmas Decorations (LED Garland & Telemetry) */}
      <ChristmasDecorations />

      {/* Snowball fight, fireworks, blackout and gravity, started from the terminal */}
      <Effects />

      <FuturisticHud scrollProgress={scrollProgress} />

      {/* Top Floating Glass Navigation */}
      <Navigation
        onOpenBusinessCard={() => setIsBusinessCardOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Sections Content */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <FeaturedSection />
        <ProjectsSection />
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </main>

      {/* Floating Action Buttons Bottom Right */}
      <AnimatePresence>
        {showFloatingActions && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-2.5"
          >
            {/* Terminal Quick Button */}
            <button
              onClick={() => setIsTerminalOpen(true)}
              className="w-11 h-11 rounded-xl bg-paper text-ink border border-ink/20 flex items-center justify-center press relative"
              title="Interactive Terminal [~]"
            >
              <Terminal size={16} />
            </button>

            {/* Business Card Button */}
            <button
              onClick={() => setIsBusinessCardOpen(true)}
              className="w-11 h-11 rounded-xl bg-paper text-ink border border-ink/20 flex items-center justify-center press relative"
              title="Digital Business Card"
            >
              <CreditCard size={16} />
            </button>

            {/* Scroll to Top with Circular Progress */}
            <button
              onClick={scrollToTop}
              className="relative w-11 h-11 rounded-xl bg-paper text-ink border border-ink/20 flex items-center justify-center press relative"
              title="Scroll to Top"
            >
              <ArrowUp size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive HUD Terminal CLI Modal */}
      <HudTerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onNavigate={handleNavigateFromTerminal}
      />

      {/* Titanium Digital Business Card Modal */}
      <BusinessCardModal
        isOpen={isBusinessCardOpen}
        onClose={() => setIsBusinessCardOpen(false)}
      />

      {/* Footer */}
      <footer className="px-4 sm:px-6 pt-14 pb-24 md:pb-20 bg-paper text-ink border-t border-ink/15 relative z-10">
        <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-[1.4fr_1fr] items-end">
          <div>
            <p className="font-display text-5xl sm:text-6xl leading-none">Richard Biju Melath</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft max-w-sm">
              AI & Software Developer specializing in multi-agent systems, large language model architectures, and scalable cloud backends.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-11 h-11 rounded-lg bg-raised text-ink hover:bg-role text-white flex items-center justify-center press"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-ink-soft">{language === 'de' ? 'Trier, Deutschland' : 'Trier, Germany'}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 text-sm font-semibold">
            {footerLinks.map(({ key, href }) => (
              <a key={key} href={href} className="py-2 hover:text-role-bright underline-offset-4 hover:underline">
                {t(key)}
              </a>
            ))}
            <button onClick={() => setIsTerminalOpen(true)} className="py-2 text-left hover:text-role-bright underline-offset-4 hover:underline">
              Terminal
            </button>
          </nav>

          <p className="md:col-span-2 pt-6 border-t border-ink/15 text-sm text-ink-soft">
            © {new Date().getFullYear()} Richard Biju Melath. Built with React, TypeScript and Tailwind.
          </p>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
};

export default Index;
