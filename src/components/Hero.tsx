'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Play, ChevronDown, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import { fadeUp, heroHeadline, staggerContainer } from '@/lib/motionVariants';

const HEADLINES = [
  'Building scalable printing systems & LLM-powered products.',
  'Designing end-to-end ML systems that go from prototype to production.',
  'Optimizing inference at scale and shipping generative experiences.',
];

const SKILLS = ['LLM Inference', 'Printing Backends', 'RAG Systems', 'Generative AI', 'MLOps', 'CUDA'];

// ── Canvas Particle System ──────────────────────────────────────────────────
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: Particle[] = [];
    const PARTICLE_COUNT = 70;
    const CONNECTION_DIST = 130;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    let frame = 0;
    let raf: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14,165,164,${p.alpha})`;
        ctx.fill();
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const opacity = (1 - dist / CONNECTION_DIST) * 0.2;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124,58,237,${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
      aria-hidden="true"
    />
  );
}

// ── Typewriter ──────────────────────────────────────────────────────────────
function Typewriter({ texts }: { texts: string[] }) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = texts[idx];
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 40);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2400);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 18);
        return () => clearTimeout(t);
      } else {
        setIdx((i) => (i + 1) % texts.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, idx, texts]);

  return (
    <span>
      {displayed}
      <span className="inline-block w-0.5 h-7 ml-0.5 bg-primary align-middle animate-pulse" aria-hidden="true" />
    </span>
  );
}

// ── Main Hero ───────────────────────────────────────────────────────────────
export default function Hero() {
  const [taglines, setTaglines] = useState<string[]>([]);
  const [loadingTaglines, setLoadingTaglines] = useState(false);
  const [showTaglines, setShowTaglines] = useState(false);

  const generateTaglines = useCallback(async () => {
    setLoadingTaglines(true);
    try {
      const res = await fetch('/api/playground', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt:
            'Generate 3 short hero taglines (8-12 words each) for an ML engineer specializing in LLM inference, printing backends, and generative AI. Output them as a numbered list, one per line.',
          max_tokens: 150,
          temperature: 0.9,
        }),
      });
      const data = await res.json();
      if (data.content) {
        const lines = data.content
          .split('\n')
          .map((l: string) => l.replace(/^\d+\.\s*/, '').trim())
          .filter((l: string) => l.length > 0)
          .slice(0, 3);
        setTaglines(lines);
        setShowTaglines(true);
      }
    } catch {
      setTaglines(['AI-powered systems from idea to impact, at scale.', 'Where ML meets engineering excellence.', 'Production ML: fast, safe, and delightful.']);
      setShowTaglines(true);
    } finally {
      setLoadingTaglines(false);
    }
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(14,165,164,0.12)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_80%_80%,rgba(124,58,237,0.12)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\' width=\'32\' height=\'32\' fill=\'none\' stroke=\'rgb(148 163 184 / 0.04)\'%3e%3cpath d=\'M0 .5H31.5V32\'/%3e%3c/svg%3e')]" />
        <HeroCanvas />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-32 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer(0.1)}
        >
          {/* Available pill */}
          <motion.div variants={fadeUp} className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border border-success/30 bg-success/10 text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Available for new projects
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            id="hero-headline"
            variants={heroHeadline}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
          >
            <span className="text-slate-100">I build </span>
            <span className="gradient-text">
              <Typewriter texts={HEADLINES} />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-4 leading-relaxed"
          >
            I design end-to-end ML systems, optimize inference at scale, and ship generative
            experiences that delight users — from CUDA kernels to polished UIs.
          </motion.p>

          {/* Skills strip */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-2 mb-10">
            {SKILLS.map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </motion.div>

          {/* CTA row */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center items-center gap-4 mb-10">
            <Link href="/projects">
              <Button size="lg" icon={<ArrowRight size={18} />} iconPosition="right">
                Explore Projects
              </Button>
            </Link>
            <Link href="/playground">
              <Button size="lg" variant="secondary" icon={<Play size={16} />}>
                Open Live Demo
              </Button>
            </Link>
          </motion.div>

          {/* AI Tagline generator */}
          <motion.div variants={fadeUp} className="flex flex-col items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              icon={<Sparkles size={14} />}
              loading={loadingTaglines}
              onClick={generateTaglines}
            >
              Generate AI taglines
            </Button>

            <AnimatePresence>
              {showTaglines && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="card p-5 max-w-md w-full text-left"
                >
                  <p className="text-xs text-muted mb-3 font-semibold uppercase tracking-widest">AI-generated taglines</p>
                  <ul className="space-y-2">
                    {taglines.map((t, i) => (
                      <li key={i} className="text-sm text-slate-300 flex gap-2">
                        <span className="text-primary font-bold">{i + 1}.</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={24} className="text-muted/40" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
