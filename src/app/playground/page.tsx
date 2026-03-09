import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Playground from '@/components/Playground';
import Section, { SectionTitle } from '@/components/ui/Section';
import { Cpu, Shield, Zap, Code2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Playground',
  description: 'Interactive AI model playground — ask anything about ML engineering, LLM systems, and generative AI.',
};

const FEATURES = [
  { icon: Zap, label: 'Live Inference', desc: 'Calls a real LLM endpoint or runs in mock mode if no key is set.' },
  { icon: Shield, label: 'Safety Filtered', desc: 'Blocklist + length guard. PII is redacted before logging.' },
  { icon: Cpu, label: 'Rate Limited', desc: '10 requests/minute per IP to keep it fair and cost-controlled.' },
  { icon: Code2, label: 'Export Snippets', desc: 'One-click cURL snippet export for any prompt you run.' },
];

export default function PlaygroundPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="pt-24">
        <Section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <SectionTitle
            label="Interactive Demo"
            title="Model Playground"
            subtitle="Ask anything about ML systems, LLM inference, generative AI, or printing backends. Powered by GPT-4o mini (or a mock fallback)."
          />

          {/* Feature badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
            {FEATURES.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="card p-3 text-center flex flex-col items-center gap-2">
                <Icon size={18} className="text-primary" />
                <span className="text-xs font-semibold text-slate-200">{label}</span>
                <span className="text-xs text-muted leading-snug">{desc}</span>
              </div>
            ))}
          </div>

          <Playground />

          {/* Prompt template hints */}
          <div className="mt-10 card p-5">
            <h3 className="text-sm font-bold text-slate-100 mb-4">💡 Prompt ideas</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted">
              {[
                'Explain speculative decoding and its speedup benefits',
                'Compare BM25 sparse retrieval vs dense vector search',
                'How would you design a print job scheduling system?',
                'What are the main challenges in deploying 70B parameter models?',
                'Describe the LoRA fine-tuning workflow for a domain-specific task',
                'Explain continuous batching in LLM serving infrastructure',
              ].map((p) => (
                <li key={p} className="flex gap-2 items-start">
                  <span className="text-primary mt-0.5">›</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
