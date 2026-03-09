'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer } from '@/lib/motionVariants';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  stagger?: boolean;
  delay?: number;
}

export default function Section({ children, className, id, stagger = true, delay = 0 }: SectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger ? staggerContainer() : fadeUp}
      transition={{ delay }}
      className={cn('w-full', className)}
    >
      {children}
    </motion.section>
  );
}

export function SectionTitle({
  label,
  title,
  subtitle,
  center = false,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <motion.div variants={fadeUp} className={cn('mb-12', center && 'text-center')}>
      {label && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-primary mb-3">
          <span className="w-6 h-px bg-primary" />
          {label}
          <span className="w-6 h-px bg-primary" />
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-muted text-lg max-w-2xl">{subtitle}</p>}
    </motion.div>
  );
}
