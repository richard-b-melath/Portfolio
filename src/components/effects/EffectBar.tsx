import { useEffect, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEnvironment } from '@/context/EnvironmentContext';
import { useLanguage } from '@/context/LanguageContext';

/** Says what is going on and how to stop it. Escape works too. */
export const EffectBar = ({ children }: { children: ReactNode }) => {
  const { setEffect } = useEnvironment();
  const { language } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setEffect('none');
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setEffect]);

  return (
    <div data-effect-bar className="fixed top-[84px] inset-x-0 z-[60] flex justify-center px-4 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-1 rounded-md bg-raised border border-ink/25 pl-4 text-sm font-semibold text-ink shadow-2xl pointer-events-auto"
      >
        <span role="status">{children}</span>
        <button
          type="button"
          onClick={() => setEffect('none')}
          className="w-10 h-10 shrink-0 flex items-center justify-center text-ink-soft hover:text-ink"
          aria-label={language === 'de' ? 'Beenden' : 'Stop'}
          title="Esc"
        >
          <X size={16} />
        </button>
      </motion.div>
    </div>
  );
};
