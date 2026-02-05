'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type MotionFadeProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

const MotionFade = ({ children, delay = 0, className }: MotionFadeProps) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
};

export default MotionFade;
