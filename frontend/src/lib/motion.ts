import { motion } from 'motion/react';
import type { ComponentType } from 'react';

// Shared motion variants and helpers

export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.65, 0, 0.35, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easeOut } },
};

export const staggerContainer = (stagger = 0.08, delay = 0) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

export const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } },
};

// Pre-created motion components for common HTML elements
export const MDiv = motion.create('div');
export const MSection = motion.create('section');
export const MH2 = motion.create('h2');
export const MP = motion.create('p');
export const MSpan = motion.create('span');
export const MButton = motion.create('button');
export const MA = motion.create('a');
export const MImg = motion.create('img');
export const MUL = motion.create('ul');
export const MLI = motion.create('li');

// Type helper for icon components
export type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;
