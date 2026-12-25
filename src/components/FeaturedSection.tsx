import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const publications = [
  {
    tag: 'IEEE',
    date: '2025',
    title: 'Harnessing Deep Learning for Early Detection of Plant Diseases: A Comprehensive Approach',
    detail: 'IEEE Conference Proceedings',
    link: 'https://ieeexplore.ieee.org/abstract/document/11168593',
  },
  {
    tag: 'IJISAE',
    date: '2024',
    title: 'Automating Tomorrow: The Convergence of AI and Robotics',
    detail: 'International Journal of Intelligent Systems and Applications in Engineering',
    link: 'https://ijisae.org/index.php/IJISAE/article/view/6543/5392',
  },
];

const honors = [
  {
    tag: 'Top 10 Team',
    date: '2024',
    title: 'IBM watsonx Challenge: Students',
    detail: 'Team Voxia, prompt engineering track. Also shortlisted for the IBM watsonx AI hackathon in Kochi and the IEDC Innovation Challenge.',
    link: '/ibm2.jpg',
  },
  {
    tag: 'Certificate of Appreciation',
    date: '2024 – 2025',
    title: 'Shankarani AI',
    detail: 'From Adi Shankara Institute of Engineering and Technology, for the campus chatbot.',
    link: 'https://www.adishankara.ac.in/',
  },
];

export const FeaturedSection = () => {
  const { t } = useLanguage();

  const groups = [
    { title: t('research.peer'), items: publications },
    { title: t('research.honors'), items: honors },
  ];

  return (
    <section id="featured" className="py-14 px-4 sm:px-6 relative scene">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl leading-[0.9] font-display text-ink uppercase">
          {t('research.title1')} {t('research.title2')}
        </h2>

        <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="pb-3 text-sm font-semibold text-ink-soft">{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.title} className="border-t border-ink/15">
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="group block py-4">
                      <span className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-semibold text-role-bright">{item.tag}</span>
                        <span className="text-ink-soft">{item.date}</span>
                      </span>
                      <span className="mt-1 flex items-start justify-between gap-3 font-bold leading-snug text-ink group-hover:underline underline-offset-4">
                        {item.title}
                        <ExternalLink size={14} className="mt-1 shrink-0 text-ink-soft" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{item.detail}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
