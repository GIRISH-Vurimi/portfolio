'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Copy, RotateCcw, ChevronDown, Code2, Loader2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { fadeUp } from '@/lib/motionVariants';
import { cn } from '@/lib/utils';

const PRESET_PROMPTS = [
  { label: 'Explain LLM inference', prompt: 'Explain how LLM inference works and what key optimizations matter for low-latency production serving.' },
  { label: 'Architecture: Printing Backend', prompt: 'Describe the architecture of a high-throughput printing backend. What are the key components and tradeoffs?' },
  { label: 'RAG system design', prompt: 'How would you design a production RAG system with hybrid search? What are the main challenges?' },
  { label: 'Generative AI overview', prompt: 'Give a concise overview of the generative AI landscape in 2024: key models, use cases, and engineering challenges.' },
  { label: 'Code: CUDA kernel', prompt: 'Show a simple CUDA kernel example and explain how it achieves GPU parallelism.' },
];

const MAX_TOKENS_LIMIT = 800;
const PROMPT_MAX_LENGTH = 1500;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface UsageInfo {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  model?: string;
}

export default function Playground() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usage, setUsage] = useState<UsageInfo | null>(null);
  const [maxTokens, setMaxTokens] = useState(400);
  const [copied, setCopied] = useState(false);
  const responseRef = useRef<HTMLDivElement>(null);

  const submit = useCallback(async (p?: string) => {
    const finalPrompt = (p ?? prompt).trim();
    if (!finalPrompt || loading) return;
    setError(null);
    setLoading(true);
    setMessages((m) => [...m, { role: 'user', content: finalPrompt }]);
    if (!p) setPrompt('');

    try {
      const res = await fetch('/api/playground', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: finalPrompt, max_tokens: maxTokens, temperature: 0.7 }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Request failed');

      setMessages((m) => [...m, { role: 'assistant', content: data.content }]);
      if (data.usage) setUsage({ ...data.usage, model: data.model });
      setTimeout(() => responseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, [prompt, loading, maxTokens]);

  const copyLast = useCallback(() => {
    const last = messages.filter(m => m.role === 'assistant').at(-1);
    if (!last) return;
    navigator.clipboard.writeText(last.content).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }, [messages]);

  const reset = useCallback(() => { setMessages([]); setUsage(null); setError(null); setPrompt(''); }, []);

  const exportCurl = useCallback(() => {
    const lastUser = messages.filter(m => m.role === 'user').at(-1);
    if (!lastUser) return;
    const snippet = `curl -X POST ${window.location.origin}/api/playground \\
  -H "Content-Type: application/json" \\
  -d '{"prompt":"${lastUser.content.replace(/'/g, "\\'")}","max_tokens":${maxTokens}}'`;
    navigator.clipboard.writeText(snippet);
    alert('cURL snippet copied to clipboard!');
  }, [messages, maxTokens]);

  const tokenPercent = Math.round((maxTokens / MAX_TOKENS_LIMIT) * 100);

  return (
    <div className="flex flex-col gap-6">
      {/* Preset chips */}
      <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
        {PRESET_PROMPTS.map(({ label, prompt: p }) => (
          <button
            key={label}
            onClick={() => submit(p)}
            className="text-xs px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary hover:bg-primary/15 hover:border-primary/40 transition-colors font-medium"
            aria-label={`Use preset: ${label}`}
          >
            {label}
          </button>
        ))}
      </motion.div>

      {/* Messages area */}
      <AnimatePresence>
        {messages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="card overflow-hidden"
          >
            <div className="max-h-96 overflow-y-auto p-5 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={cn('flex gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs text-white font-bold shrink-0 mt-0.5">
                      AI
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed',
                      msg.role === 'user'
                        ? 'bg-primary/15 text-slate-200 rounded-tr-sm border border-primary/20'
                        : 'bg-surface text-slate-300 rounded-tl-sm border border-white/5 mono whitespace-pre-wrap'
                    )}
                  >
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-xs text-violet-300 font-bold shrink-0 mt-0.5">
                      You
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0">
                    <Loader2 size={14} className="text-white animate-spin" />
                  </div>
                  <div className="card px-4 py-3 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={responseRef} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error */}
      {error && (
        <div className="rounded-md border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Input */}
      <motion.div variants={fadeUp} className="card p-4">
        <textarea
          className="w-full bg-transparent text-slate-200 placeholder:text-muted text-sm resize-none outline-none min-h-[80px] max-h-48"
          placeholder="Ask anything about ML, LLMs, printing backends, or generative AI…"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value.slice(0, PROMPT_MAX_LENGTH))}
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit(); }}
          aria-label="Playground prompt input"
        />
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
          <span className="text-xs text-muted mono">{prompt.length}/{PROMPT_MAX_LENGTH}</span>
          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <>
                <Button variant="ghost" size="sm" icon={<Copy size={13} />} onClick={copyLast}>{copied ? 'Copied!' : 'Copy'}</Button>
                <Button variant="ghost" size="sm" icon={<Code2 size={13} />} onClick={exportCurl}>cURL</Button>
                <Button variant="ghost" size="sm" icon={<RotateCcw size={13} />} onClick={reset}>Reset</Button>
              </>
            )}
            <Button size="sm" icon={<Send size={14} />} iconPosition="right" loading={loading} onClick={() => submit()}>
              {loading ? 'Thinking…' : 'Send (Ctrl+↵)'}
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Token slider + Usage */}
      <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex-1">
          <label className="text-xs text-muted mb-2 block">Max tokens: <span className="text-primary font-semibold">{maxTokens}</span></label>
          <input
            type="range" min={64} max={MAX_TOKENS_LIMIT} step={32}
            value={maxTokens}
            onChange={(e) => setMaxTokens(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none bg-surface accent-primary"
            aria-label="Max response tokens"
          />
        </div>
        {usage && (
          <div className="card px-4 py-3 text-xs text-muted mono flex flex-col gap-1 min-w-[200px]">
            <div className="flex justify-between"><span>Model</span><span className="text-primary">{usage.model ?? 'mock'}</span></div>
            <div className="flex justify-between"><span>Prompt tokens</span><span>{usage.prompt_tokens}</span></div>
            <div className="flex justify-between"><span>Completion</span><span>{usage.completion_tokens}</span></div>
            <div className="flex justify-between font-semibold text-slate-300"><span>Total</span><span>{usage.total_tokens}</span></div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
