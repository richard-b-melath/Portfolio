import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { LeafScan, RobotArm } from './ResearchArt';
import { SectionHeading } from './SectionHeading';

const publications = [
  {
    Art: LeafScan,
    tag: 'IEEE',
    date: '2025',
    title: 'Harnessing Deep Learning for Early Detection of Plant Diseases: A Comprehensive Approach',
    detail: 'IEEE Conference Proceedings',
    link: 'https://ieeexplore.ieee.org/abstract/document/11168593',
  },
  {
    Art: RobotArm,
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

const rise = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
} as const;
const ease = [0.23, 1, 0.32, 1] as const;

export const FeaturedSection = () => {
  const { t } = useLanguage();

  return (
    <section id="featured" className="scene relative px-4 sm:px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading>{`${t('research.title1')} ${t('research.title2')}`}</SectionHeading>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {publications.map(({ Art, ...paper }, i) => (
            <motion.a
              key={paper.title}
              {...rise}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              href={paper.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl overflow-hidden bg-raised"
            >
              <span className="block aspect-[16/9] md:aspect-[2/1] px-6 pt-5 bg-[rgb(var(--role)/0.16)]">
                <Art />
              </span>
              <span className="flex-1 flex flex-col p-6 sm:p-7">
                <span className="text-xl sm:text-2xl font-bold leading-snug tracking-[-0.01em] text-ink text-balance">{paper.title}</span>
                <span className="mt-auto pt-5 flex items-end justify-between gap-4 text-sm text-ink-soft">
                  <span>{paper.detail}, {paper.date}</span>
                  <ArrowUpRight size={22} aria-hidden="true" className="shrink-0 text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </span>
            </motion.a>
          ))}
        </div>

        <h3 className="sr-only">{t('research.honors')}</h3>
        <ul className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {honors.map((item, i) => (
            <motion.li key={item.title} {...rise} transition={{ duration: 0.7, delay: i * 0.1, ease }}>
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="block font-display text-4xl sm:text-5xl leading-none text-role-bright">{item.tag}</span>
                <span className="mt-3 block text-lg font-bold text-ink group-hover:underline underline-offset-4">{item.title}, {item.date}</span>
                <span className="mt-1.5 block max-w-[52ch] text-base leading-relaxed text-ink-soft">{item.detail}</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};
