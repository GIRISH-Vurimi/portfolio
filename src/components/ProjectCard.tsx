'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, TrendingUp } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { cardHover, fadeUp } from '@/lib/motionVariants';
import type { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const domainColors: Record<string, 'default' | 'accent' | 'success' | 'muted'> = {
    llm: 'default',
    ml: 'accent',
    printing: 'success',
    generative: 'muted',
    systems: 'muted',
  };

  return (
    <motion.article
      variants={fadeUp}
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="card group flex flex-col h-full overflow-hidden"
      aria-label={project.title}
    >
      {/* Top accent line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex flex-col flex-1 p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant={domainColors[project.domain]}>{project.domain.toUpperCase()}</Badge>
              {project.featured && (
                <span className="text-xs text-amber-300 font-semibold">★ Featured</span>
              )}
            </div>
            <h3 className="text-base font-bold text-slate-100 group-hover:text-primary transition-colors leading-snug">
              {project.title}
            </h3>
          </div>
          {/* Links */}
          <div className="flex gap-1 shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-md text-muted hover:text-slate-100 hover:bg-white/5 transition-colors"
                aria-label={`${project.title} on GitHub`}
              >
                <Github size={16} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                className="p-1.5 rounded-md text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted leading-relaxed mb-4 flex-1">{project.description}</p>

        {/* Impact metrics */}
        <div className="mb-4 p-3 rounded-md bg-background/60 border border-white/5">
          <div className="flex items-center gap-1.5 mb-2">
            <TrendingUp size={13} className="text-success" />
            <span className="text-xs font-semibold text-success uppercase tracking-wide">Impact</span>
          </div>
          <ul className="space-y-1">
            {project.impact.map((imp) => (
              <li key={imp} className="text-xs text-slate-300 flex items-start gap-1.5">
                <span className="text-primary mt-0.5">·</span>
                {imp}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>

      {/* Scale animation overlay */}
      <motion.div
        variants={cardHover}
        className="pointer-events-none"
      />
    </motion.article>
  );
}
