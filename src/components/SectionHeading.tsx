import { motion } from 'framer-motion';

const ease = [0.23, 1, 0.32, 1] as const;

/** Section title whose words rise into place the first time it is seen. */
export const SectionHeading = ({ children, className = '' }: { children: string; className?: string }) => (
  <motion.h2
    initial="hidden"
    whileInView="shown"
    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    transition={{ staggerChildren: 0.07 }}
    className={`font-display uppercase leading-[0.9] text-5xl sm:text-6xl lg:text-7xl ${className}`}
  >
    {children.split(' ').map((word, i) => (
      <span key={`${word}-${i}`}>
        <span className="inline-block overflow-hidden pt-[0.12em] -mt-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%' }, shown: { y: 0 } }}
            transition={{ duration: 0.75, ease }}
          >
            {word}
          </motion.span>
        </span>{' '}
      </span>
    ))}
  </motion.h2>
);
