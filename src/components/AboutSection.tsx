import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export const AboutSection = () => {
  const { language, t } = useLanguage();

  return (
    <section id="about" className="py-14 px-4 sm:px-6 relative scene">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl grid gap-6 md:gap-12 md:grid-cols-[16rem_1fr] md:items-center"
      >
        <img
          src="/richard_portrait.jpg"
          alt="Richard Biju Melath"
          className="w-40 md:w-64 aspect-[4/5] object-cover rounded-xl bg-white border border-ink/20"
        />

        <div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[0.9] font-display text-ink uppercase">
            {t('about.title1')} {t('about.title2')}
          </h2>
          <div className="mt-5 max-w-2xl space-y-3 text-base text-ink-soft leading-relaxed">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>
          <p className="mt-5 text-sm font-semibold text-ink flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            {language === 'de' ? 'Offen für KI- und Entwicklerstellen' : 'Open to AI and developer roles'}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
