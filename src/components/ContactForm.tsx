'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Loader2, Calendar, Download } from 'lucide-react';
import Button from '@/components/ui/Button';
import { fadeUp } from '@/lib/motionVariants';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: 'Portfolio Inquiry', message: '', website: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Something went wrong');
      setStatus('success');
      setStatusMessage(data.message ?? "Message sent! I'll get back to you within 24 hours.");
      setForm({ name: '', email: '', subject: 'Portfolio Inquiry', message: '', website: '' });
    } catch (err) {
      setStatus('error');
      setStatusMessage(err instanceof Error ? err.message : 'Failed to send message. Please try email directly.');
    }
  };

  const inputClass = 'w-full bg-slate-900/40 border border-white/5 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder:text-muted/50 focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all duration-300 backdrop-blur-sm';

  return (
    <div className="flex flex-col gap-8 glass p-8 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden group">
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-700" />
      
      <div className="relative flex flex-col gap-6">
        {/* Status message */}
        <AnimatePresence>
          {status === 'success' && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="flex items-start gap-3 rounded-xl border border-success/30 bg-success/10 px-5 py-4 text-sm text-emerald-300 shadow-lg shadow-success/5"
            >
              <CheckCircle size={20} className="shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="flex items-start gap-3 rounded-xl border border-danger/30 bg-danger/10 px-5 py-4 text-sm text-red-300 shadow-lg shadow-danger/5"
            >
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
          {/* Honeypot — hidden from users */}
          <input type="text" name="website" value={form.website} onChange={update('website')} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="group/input">
              <label htmlFor="contact-name" className="text-xs text-muted/80 mb-2 block font-semibold tracking-wide uppercase">Name *</label>
              <input id="contact-name" type="text" required className={inputClass} placeholder="Girish Vurimi" value={form.name} onChange={update('name')} />
            </div>
            <div className="group/input">
              <label htmlFor="contact-email" className="text-xs text-muted/80 mb-2 block font-semibold tracking-wide uppercase">Email *</label>
              <input id="contact-email" type="email" required className={inputClass} placeholder="you@example.com" value={form.email} onChange={update('email')} />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="text-xs text-muted/80 mb-2 block font-semibold tracking-wide uppercase">Subject</label>
            <div className="relative">
              <select id="contact-subject" className={`${inputClass} appearance-none`} value={form.subject} onChange={update('subject')}>
                <option>Portfolio Inquiry</option>
                <option>Job Opportunity</option>
                <option>Research Collaboration</option>
                <option>Project / Contract</option>
                <option>Other</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted/50">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="text-xs text-muted/80 mb-2 block font-semibold tracking-wide uppercase flex justify-between">
              <span>Message *</span>
              <span className="text-muted/40 lowercase font-normal italic">{form.message.length}/2000</span>
            </label>
            <textarea id="contact-message" required rows={6} className={`${inputClass} resize-none`} placeholder="Tell me about your project, role, or idea…" value={form.message} onChange={update('message')} maxLength={2000} />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="relative group/btn">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-30 group-hover/btn:opacity-60 transition duration-500" />
              <Button type="submit" size="lg" loading={status === 'loading'} className="relative w-full sm:w-auto overflow-hidden shadow-xl" icon={<Send size={16} />} iconPosition="right">
                {status === 'loading' ? 'Processing…' : 'Send Message'}
              </Button>
            </div>
            
            <a href="/resume.pdf" download className="inline-flex w-full sm:w-auto">
              <Button variant="secondary" size="lg" icon={<Download size={16} />} type="button" className="w-full">CV / Résumé</Button>
            </a>
          </div>
        </form>

        {/* Security / Privacy Footer */}
        <div className="pt-6 border-t border-white/5">
          <div className="flex items-start gap-3 bg-white/[0.02] rounded-xl p-4 border border-white/[0.05]">
            <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center shrink-0 border border-primary/10">
              <span className="text-lg">🔒</span>
            </div>
            <div className="text-[11px] leading-relaxed text-muted line-clamp-2 hover:line-clamp-none transition-all duration-300">
              <strong className="text-slate-300">Privacy First:</strong> Your data is encrypted and used only for direct response. 
              Request data erasure at any time via <a href="mailto:hello@girishvurimi.dev" className="text-primary hover:text-primary-light transition-colors font-medium">hello@girishvurimi.dev</a>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
