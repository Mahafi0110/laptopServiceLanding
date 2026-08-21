import { motion } from 'motion/react';
import { fadeUp, staggerContainer } from '@/lib/motion';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  badge,
  title,
  highlight,
  description,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}
    >
      {badge && (
        <motion.div
          variants={fadeUp}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-cyan-400/20 mb-4 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span className="text-xs font-semibold text-cyan-200 uppercase tracking-wider">
            {badge}
          </span>
        </motion.div>
      )}
      <motion.h2
        variants={fadeUp}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight"
      >
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
