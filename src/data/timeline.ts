export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  organization: string;
  description: string;
  tech?: string[];
  type: 'work' | 'education' | 'project' | 'achievement';
}

export const timelineItems: TimelineItem[] = [
  {
    id: '1',
    date: '2024 – Present',
    title: 'Senior ML Engineer',
    organization: 'AI Startup / Freelance',
    description: 'Designing production LLM inference, RAG pipelines, and generative AI products. Leading architecture from model selection to Kubernetes-native deployment.',
    tech: ['PyTorch', 'LangChain', 'Kubernetes', 'FastAPI'],
    type: 'work',
  },
  {
    id: '2',
    date: '2022 – 2024',
    title: 'ML Engineer — Printing Systems',
    organization: 'Enterprise Tech Company',
    description: 'Built high-throughput printing backend processing 10K+ jobs/day. Integrated ML for predictive resource allocation, reducing failures by 85%.',
    tech: ['Node.js', 'Redis', 'PostgreSQL', 'Python', 'Docker'],
    type: 'work',
  },
  {
    id: '3',
    date: '2021',
    title: 'LLM Inference Engine v1 — Open Source',
    organization: 'Open Source',
    description: 'Published a custom inference server with speculative decoding and continuous batching, achieving 3× throughput. 500+ GitHub stars in month one.',
    tech: ['CUDA', 'Python', 'Triton', 'FastAPI'],
    type: 'project',
  },
  {
    id: '4',
    date: '2020 – 2022',
    title: 'Software Engineer — Backend Systems',
    organization: 'Tech Company',
    description: 'Designed distributed microservices for document processing and print job orchestration. Real-time monitoring with <2s detection latency.',
    tech: ['Node.js', 'Go', 'Kafka', 'Grafana'],
    type: 'work',
  },
  {
    id: '5',
    date: '2020',
    title: 'M.Tech — Computer Science',
    organization: 'University',
    description: 'Specialization in ML & Distributed Systems. Thesis on 8-bit quantization for efficient transformer inference. 2 conference papers published.',
    tech: ['PyTorch', 'CUDA', 'Transformers'],
    type: 'education',
  },
  {
    id: '6',
    date: '2018 – 2020',
    title: 'Research Intern — NLP Lab',
    organization: 'Research Institution',
    description: 'Low-resource NLP and cross-lingual transfer learning for Indian languages. Published at ACL workshop.',
    tech: ['Python', 'PyTorch', 'HuggingFace'],
    type: 'education',
  },
  {
    id: '7',
    date: '2018',
    title: 'B.Tech — Computer Science & Engineering',
    organization: 'University',
    description: 'Graduated with distinction. Final project: real-time object detection on Jetson Nano at 30+ FPS for warehouse monitoring.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'C++'],
    type: 'education',
  },
];
