import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import Section, { SectionTitle } from '@/components/ui/Section';
import { Github, Linkedin, Mail, Twitter, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch for job opportunities, research collaboration, or project inquiries.',
};

const CONTACT_OPTIONS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@girishvurimi.dev',
    href: 'mailto:hello@girishvurimi.dev',
    desc: 'Best for detailed inquiries',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/girishvurimi',
    href: 'https://linkedin.com/in/girishvurimi',
    desc: 'Professional network',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/girishvurimi',
    href: 'https://github.com/girishvurimi',
    desc: 'Open source projects',
  },
  {
    icon: Twitter,
    label: 'Twitter/X',
    value: '@girishvurimi',
    href: 'https://twitter.com/girishvurimi',
    desc: 'ML thoughts & updates',
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="pt-32 pb-24 relative overflow-hidden">
        {/* Background ambient glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] -z-10" />

        <Section className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionTitle
            label="Let's Connect"
            title="Get in Touch"
            subtitle="Looking for an ML expert to join your team or build a custom solution? Let's discuss how we can work together."
            center={false}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
            {/* Contact form */}
            <div className="lg:col-span-7 xl:col-span-8">
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
              {/* Contact options */}
              <div className="card p-6 flex flex-col gap-5 border-white/5 bg-slate-900/40 backdrop-blur-md">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Connect Directly</h3>
                <div className="flex flex-col gap-4">
                  {CONTACT_OPTIONS.map(({ icon: Icon, label, value, href, desc }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white/[0.03] transition-all duration-300 border border-transparent hover:border-white/5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300">
                        <Icon size={18} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-slate-200 group-hover:text-primary transition-colors">{label}</div>
                        <div className="text-xs text-muted/60">{value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Book a call */}
              <div className="card p-6 flex flex-col gap-4 border-white/5 bg-slate-900/40 backdrop-blur-md relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl -mr-12 -mt-12" />
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 border border-accent/20">
                    <Calendar size={16} className="text-accent" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-200">Sync with me</h3>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Have a specific project or role in mind? Let's hop on a 30-min discovery call to align on goals.
                </p>
                <a
                  href={process.env.NEXT_PUBLIC_CALENDLY_URL ?? 'https://calendly.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-bold rounded-xl bg-accent/10 border border-accent/20 text-violet-300 hover:bg-accent/20 transition-all duration-300 group"
                >
                  <Calendar size={14} className="group-hover:rotate-12 transition-transform" />
                  Schedule on Calendly
                </a>
              </div>

              {/* Availability */}
              <div className="card p-5 bg-emerald-500/5 border-emerald-500/20 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="relative">
                    <span className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-25" />
                    <span className="relative block w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-tight">Active Availability</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Currently open to <strong className="text-slate-200">full-time roles</strong> and <strong className="text-slate-200">ML consulting</strong> projects starting Q2 2026.
                </p>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
