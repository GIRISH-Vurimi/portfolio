import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Section, { SectionTitle } from '@/components/ui/Section';
import ExpertiseGrid from '@/components/ExpertiseGrid';

export const metadata: Metadata = {
  title: 'Girish Vurimi — ML Engineer, LLMs & Printing Backends',
};

const STATS = [
  { value: '3×', label: 'Throughput improvement', sublabel: 'on LLM inference projects' },
  { value: '10K+', label: 'Print jobs/day', sublabel: 'in production systems' },
  { value: '94%', label: 'Answer accuracy', sublabel: 'on RAG benchmarks' },
  { value: '5+', label: 'Years experience', sublabel: 'ML & systems engineering' },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />

        {/* Stats */}
        <section className="bg-surface/50 border-y border-white/5 py-14" aria-label="Key metrics">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {STATS.map(({ value, label, sublabel }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl sm:text-4xl font-extrabold gradient-text mb-1">{value}</div>
                  <div className="text-sm font-semibold text-slate-200">{label}</div>
                  <div className="text-xs text-muted mt-0.5">{sublabel}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise grid */}
        <Section className="py-20 max-w-5xl mx-auto px-4 sm:px-6" stagger>
          <SectionTitle
            label="What I Do"
            title="End-to-end ML Engineering"
            subtitle="From CUDA kernels to production APIs — I build the full stack."
            center
          />
          <ExpertiseGrid />
        </Section>
      </main>
      <Footer />
    </>
  );
}
