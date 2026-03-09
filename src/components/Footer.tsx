import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail, Zap } from 'lucide-react';

const SOCIAL = [
  { href: 'https://github.com/girishvurimi', icon: Github, label: 'GitHub' },
  { href: 'https://linkedin.com/in/girishvurimi', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://twitter.com/girishvurimi', icon: Twitter, label: 'Twitter/X' },
  { href: 'mailto:hello@girishvurimi.dev', icon: Mail, label: 'Email' },
];

const NAV = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/playground', label: 'Playground' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface/50" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-xs">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </span>
              <span className="font-bold text-sm text-slate-100">
                Girish<span className="text-primary">.</span>dev
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              ML Engineer specializing in LLM inference, printing backend systems, and generative AI.
              Building scalable, production-ready systems.
            </p>
          </div>

          {/* Quick Nav */}
          <nav aria-label="Footer navigation" className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Navigation</span>
            {NAV.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Social */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Connect</span>
            {SOCIAL.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors group"
                aria-label={label}
              >
                <Icon size={15} className="group-hover:scale-110 transition-transform" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted">
          <span>© {new Date().getFullYear()} Girish Vurimi. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with Next.js · Tailwind · Framer Motion
          </span>
        </div>
      </div>
    </footer>
  );
}
