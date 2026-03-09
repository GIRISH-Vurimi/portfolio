'use client';

import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/lib/motionVariants';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const ITEMS = [
  { icon: '🧠', title: 'LLM Inference & Serving', desc: 'Custom inference servers, GPTQ/AWQ quantization, speculative decoding, continuous batching for 7B–70B parameter models.', },
  { icon: '🖨️', title: 'Printing Backend Systems', desc: 'Priority queue orchestration, per-tenant SLA guarantees, resource allocation, real-time status, and retry logic at enterprise scale.', },
  { icon: '🔍', title: 'RAG & Knowledge Systems', desc: 'Hybrid retrieval (dense + sparse), adaptive re-ranking, multi-modal ingestion, and cited answers with 94% accuracy.', },
  { icon: '🎨', title: 'Generative AI', desc: 'Stable Diffusion pipelines, LoRA fine-tuning, ControlNet, text-to-image, inpainting, and real-time generative interfaces.', },
  { icon: '⚙️', title: 'MLOps & Platforms', desc: 'Kubernetes-native training orchestration, MLflow, DVC, distributed training with DDP & DeepSpeed, A/B deployment.', },
  { icon: '📄', title: 'Document Intelligence', desc: 'Layout-aware OCR, LLM-based structured field extraction, multi-modal processing, 96% extraction accuracy.', },
];

export default function ExpertiseGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer(0.07)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      {ITEMS.map(({ icon, title, desc }) => (
        <motion.div
          key={title}
          variants={fadeUp}
          className="card p-5 flex flex-col gap-3 hover:border-primary/30 transition-colors cursor-default"
        >
          <span className="text-3xl">{icon}</span>
          <h3 className="font-bold text-slate-100 text-sm">{title}</h3>
          <p className="text-xs text-muted leading-relaxed">{desc}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
