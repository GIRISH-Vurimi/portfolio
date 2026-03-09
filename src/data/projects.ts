export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  tags: string[];
  tech: string[];
  impact: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  domain: 'ml' | 'llm' | 'printing' | 'generative' | 'systems';
}

export const projects: Project[] = [
  {
    id: 'llm-inference-engine',
    title: 'LLM Inference Engine',
    tagline: 'Sub-50ms latency server for 7B–70B parameter models',
    description: 'High-performance inference server with custom CUDA kernels and speculative decoding to serve LLMs at production scale.',
    longDescription: 'Designed a custom inference engine supporting GPTQ/AWQ quantization, continuous batching, and speculative decoding. Achieved 3× throughput over baseline vLLM through kernel fusion and memory-mapped weight loading. Deployed on A100/H100 clusters with Kubernetes auto-scaling.',
    tags: ['LLM', 'CUDA', 'Inference', 'Production'],
    tech: ['Python', 'CUDA', 'PyTorch', 'FastAPI', 'Kubernetes', 'Redis'],
    impact: ['3× throughput vs baseline', '<50ms p95 latency', '99.9% uptime SLA'],
    github: 'https://github.com/girishvurimi',
    demo: '/playground',
    featured: true,
    domain: 'llm',
  },
  {
    id: 'print-backend',
    title: 'High-Throughput Print Backend',
    tagline: 'Scalable job queue processing 10K+ print jobs/day',
    description: 'End-to-end printing backend managing job intake, resource allocation, driver negotiation, and delivery at enterprise scale.',
    longDescription: 'Built a distributed job orchestration system using a priority queue (Redis Streams) with per-tenant SLA guarantees. Includes real-time job status, automatic retry with exponential backoff, and webhook integrations. Processes 10,000+ jobs daily with <0.1% failure rate.',
    tags: ['Systems', 'Queue', 'Real-time', 'Enterprise'],
    tech: ['Node.js', 'Redis', 'PostgreSQL', 'Docker', 'WebSockets', 'Grafana'],
    impact: ['10K+ jobs/day', '<0.1% failure rate', '4× faster than legacy'],
    github: 'https://github.com/girishvurimi',
    demo: '/projects#printing-visualizer',
    featured: true,
    domain: 'printing',
  },
  {
    id: 'rag-knowledge-base',
    title: 'RAG Knowledge Base Engine',
    tagline: 'Retrieval-Augmented Generation with adaptive re-ranking',
    description: 'Production RAG pipeline with hybrid search (dense + sparse) and an LLM-based re-ranker achieving 94% answer accuracy.',
    longDescription: 'Engineered a RAG system combining BM25 sparse retrieval with dense vector search (pgvector). Cross-encoder re-ranker fine-tuned for domain. Supports multi-modal docs (PDF, PPTX, images+OCR). Every answer includes cited source chunks.',
    tags: ['RAG', 'Vector DB', 'NLP', 'Retrieval'],
    tech: ['Python', 'LangChain', 'pgvector', 'FastAPI', 'React', 'Docker'],
    impact: ['94% answer accuracy', '200ms median latency', '50K+ docs indexed'],
    github: 'https://github.com/girishvurimi',
    featured: true,
    domain: 'llm',
  },
  {
    id: 'generative-art',
    title: 'Generative Art Pipeline',
    tagline: 'Diffusion-based art with LoRA fine-tuning and ControlNet',
    description: 'End-to-end generative art platform combining Stable Diffusion, LoRA training, and ControlNet for controllable artwork generation.',
    longDescription: 'Scalable diffusion inference pipeline for text-to-image, img2img, and inpainting. Custom LoRA training for concept personalization. ControlNet integration for structural guidance. React studio UI for real-time parameter tweaking.',
    tags: ['Diffusion', 'Generative AI', 'Art', 'LoRA'],
    tech: ['Python', 'Diffusers', 'PyTorch', 'CUDA', 'React', 'FastAPI'],
    impact: ['<3s generation time', '85% user satisfaction', '5K+ images generated'],
    github: 'https://github.com/girishvurimi',
    featured: false,
    domain: 'generative',
  },
  {
    id: 'ml-platform',
    title: 'ML Training Platform',
    tagline: 'End-to-end MLOps with experiment tracking & auto-scaling',
    description: 'Kubernetes-native ML platform with distributed training, hyperparameter sweeps, and one-click model deployment.',
    longDescription: 'Supports PyTorch DDP and DeepSpeed distributed training. MLflow for experiment tracking, DVC for dataset versioning. Grafana dashboard for GPU utilization, loss curves, and inference latency tracking. A/B testing and canary rollouts built in.',
    tags: ['MLOps', 'Platform', 'Distributed', 'Kubernetes'],
    tech: ['Python', 'Kubernetes', 'MLflow', 'DeepSpeed', 'Grafana', 'Prometheus'],
    impact: ['10× faster iteration', 'Zero-downtime deploys', '20 researchers onboarded'],
    github: 'https://github.com/girishvurimi',
    featured: false,
    domain: 'ml',
  },
  {
    id: 'doc-processor',
    title: 'Intelligent Document Processor',
    tagline: 'Multi-modal document understanding with structured extraction',
    description: 'Pipeline combining OCR, layout analysis, and LLM-based extraction to turn PDFs and invoices into structured JSON.',
    longDescription: 'LayoutLM for layout-aware understanding + GPT-4o for semantic extraction. Handles handwritten text, tables, and multi-column layouts. 96% field extraction accuracy on financial docs. Includes human-in-the-loop review for low-confidence extractions.',
    tags: ['NLP', 'Document AI', 'OCR', 'Extraction'],
    tech: ['Python', 'LayoutLM', 'OpenAI', 'FastAPI', 'React', 'PostgreSQL'],
    impact: ['96% extraction accuracy', '80% cost reduction', '10K+ docs/month'],
    github: 'https://github.com/girishvurimi',
    featured: false,
    domain: 'ml',
  },
];

export const domains = [
  { value: 'all', label: 'All Projects' },
  { value: 'llm', label: 'LLMs & RAG' },
  { value: 'ml', label: 'ML / MLOps' },
  { value: 'printing', label: 'Printing Systems' },
  { value: 'generative', label: 'Generative AI' },
];
