'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap, Rocket, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { fadeUp, slideInLeft, slideInRight } from '@/lib/motionVariants';
import type { TimelineItem } from '@/data/timeline';

const TYPE_ICONS = {
  work: Briefcase,
  education: GraduationCap,
  project: Rocket,
  achievement: Trophy,
};

const TYPE_COLORS = {
  work: 'text-primary border-primary/40 bg-primary/10',
  education: 'text-violet-400 border-violet-400/40 bg-violet-400/10',
  project: 'text-amber-400 border-amber-400/40 bg-amber-400/10',
  achievement: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10',
};

function TimelineNode({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const isLeft = index % 2 === 0;
  const Icon = TYPE_ICONS[item.type];

  return (
    <div ref={ref} className="relative flex items-center justify-center md:justify-start">
      {/* Desktop: left side */}
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={isLeft ? slideInLeft : undefined}
        className={cn(
          'hidden md:flex md:w-[45%] md:text-right',
          isLeft ? 'md:pr-10' : 'md:order-3 md:pl-10 md:text-left'
        )}
      >
        {isLeft && <TimelineCard item={item} />}
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.15 }}
        className={cn(
          'relative z-10 flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center md:mx-0',
          TYPE_COLORS[item.type]
        )}
      >
        <Icon size={16} />
      </motion.div>

      {/* Desktop: right side */}
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={!isLeft ? slideInRight : undefined}
        className={cn('hidden md:flex md:w-[45%]', !isLeft ? 'md:pl-10' : 'md:order-3 md:pr-10 md:text-right')}
      >
        {!isLeft && <TimelineCard item={item} />}
      </motion.div>

      {/* Mobile: always show card below dot */}
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={fadeUp}
        className="md:hidden flex-1 ml-4"
      >
        <TimelineCard item={item} />
      </motion.div>
    </div>
  );
}

function TimelineCard({ item }: { item: TimelineItem }) {
  return (
    <div className="card p-4 w-full">
      <span className="text-xs font-mono text-primary mb-1 block">{item.date}</span>
      <h3 className="font-bold text-slate-100 text-sm leading-snug">{item.title}</h3>
      <p className="text-xs text-muted mt-0.5 mb-2">{item.organization}</p>
      <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
      {item.tech && (
        <div className="flex flex-wrap gap-1 mt-3">
          {item.tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="timeline-connector hidden md:block" aria-hidden="true" />
      <div className="md:hidden absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent" aria-hidden="true" />

      {/* Items */}
      <div className="flex flex-col gap-10 md:gap-12">
        {items.map((item, i) => (
          <TimelineNode key={item.id} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
