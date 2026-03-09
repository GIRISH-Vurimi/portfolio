import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Timeline from '@/components/Timeline';
import Section, { SectionTitle } from '@/components/ui/Section';
import { timelineItems } from '@/data/timeline';
import { Download, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about my journey as an ML engineer — printing backends, LLM research, and production systems.',
};

const SKILLS_GROUPS = [
  {
    category: 'ML & AI',
    items: ['PyTorch', 'CUDA', 'Transformers (HF)', 'LangChain', 'vLLM', 'TensorRT', 'Triton', 'Stable Diffusion'],
  },
  {
    category: 'Backend & Systems',
    items: ['Python', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Kafka', 'Go', 'gRPC'],
  },
  {
    category: 'Infrastructure & MLOps',
    items: ['Kubernetes', 'Docker', 'MLflow', 'DeepSpeed', 'Grafana', 'Prometheus', 'GitHub Actions', 'Vercel'],
  },
  {
    category: 'Frontend & UX',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebGL'],
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="pt-24">
        {/* Hero section */}
        <Section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1">
              <SectionTitle
                label="About Me"
                title="ML Engineer, Systems Builder & Generative AI Explorer"
                subtitle="I obsess over making AI fast, reliable, and impactful — from GPU kernels to polished product UIs."
              />
              <div className="prose-dark space-y-4 text-sm sm:text-base">
                <p>
                  I'm a full-stack ML engineer with a deep focus on production systems: high-throughput printing
                  backends, LLM inference optimization, and retrieval-augmented generation pipelines. I love working
                  at the intersection of research and engineering — taking ideas from paper to production.
                </p>
                <p>
                  My background spans distributed systems engineering, CUDA kernel development, and building
                  generative AI products. I care deeply about performance, reliability, and developer experience —
                  writing systems that are both technically excellent and joyful to use.
                </p>
                <p>
                  When I'm not optimizing inference latency, I'm exploring the creative side of AI: generative art
                  pipelines, multimodal models, and novel interfaces for human-AI collaboration.
                </p>
              </div>
              <div className="flex gap-3 mt-6">
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-primary text-white hover:bg-primary/85 transition-colors shadow-glow"
                >
                  <Download size={15} />
                  Download Résumé
                </a>
                <a
                  href="https://github.com/girishvurimi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-white/10 text-muted hover:text-slate-100 hover:border-primary/30 transition-colors"
                >
                  <ExternalLink size={15} />
                  GitHub
                </a>
              </div>
            </div>

            {/* Architecture diagram / Profile card */}
            <div className="w-full md:w-72 shrink-0">
              <div className="card p-5 flex flex-col gap-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl mx-auto shadow-glow">
                  🤖
                </div>
                <div className="text-center">
                  <h2 className="font-bold text-slate-100">Girish Vurimi</h2>
                  <p className="text-sm text-muted">Senior ML Engineer</p>
                </div>
                <div className="border-t border-white/5 pt-3 space-y-2">
                  {[
                    { label: 'Location', value: 'India' },
                    { label: 'Focus', value: 'LLMs & Systems' },
                    { label: 'Experience', value: '5+ years' },
                    { label: 'Status', value: '🟢 Available' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-xs">
                      <span className="text-muted">{label}</span>
                      <span className="text-slate-300 font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Skills */}
        <Section className="bg-surface/30 border-y border-white/5 py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <SectionTitle label="Skills" title="Tech Stack" subtitle="Tools and technologies I work with day-to-day." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SKILLS_GROUPS.map(({ category, items }) => (
                <div key={category} className="card p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">{category}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((s) => (
                      <span key={s} className="tag">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Timeline */}
        <Section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
          <SectionTitle label="Journey" title="Career Timeline" subtitle="From research intern to production ML engineer — the key milestones." center />
          <Timeline items={timelineItems} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
