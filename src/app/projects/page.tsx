'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import PrintingVisualizer from '@/components/PrintingVisualizer';
import Section, { SectionTitle } from '@/components/ui/Section';
import { projects, domains } from '@/data/projects';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer } from '@/lib/motionVariants';

export default function ProjectsPage() {
  const [activeDomain, setActiveDomain] = useState('all');

  const filtered = useMemo(() =>
    activeDomain === 'all' ? projects : projects.filter((p) => p.domain === activeDomain),
    [activeDomain]
  );

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="pt-24">
        <Section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <SectionTitle
            label="Work"
            title="Projects & Demos"
            subtitle="Applied ML engineering — from CUDA kernels to user-facing products."
            center
          />

          {/* Filter chips */}
          <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter projects by domain">
            {domains.map(({ value, label }) => (
              <button
                key={value}
                role="tab"
                aria-selected={activeDomain === value}
                onClick={() => setActiveDomain(value)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium border transition-all',
                  activeDomain === value
                    ? 'bg-primary text-white border-primary shadow-glow'
                    : 'border-white/10 text-muted hover:border-primary/30 hover:text-slate-100'
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Project grid */}
          <motion.div
            key={activeDomain}
            variants={staggerContainer(0.07)}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <motion.p variants={fadeUp} className="text-center text-muted py-16">
              No projects found for this filter.
            </motion.p>
          )}
        </Section>

        {/* Printing Backend Visualizer */}
        <Section className="bg-surface/30 border-y border-white/5 py-16" id="printing-visualizer">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionTitle
              label="Live Demo"
              title="Printing Backend Visualizer"
              subtitle="Watch a simulated print job queue — intake, allocation, processing, and completion in real time."
            />
            <PrintingVisualizer />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
