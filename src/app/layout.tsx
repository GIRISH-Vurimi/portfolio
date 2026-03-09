import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://girishvurimi.dev'),
  title: {
    default: 'Girish Vurimi — ML Engineer, LLMs & Printing Backends',
    template: '%s | Girish Vurimi',
  },
  description:
    'Portfolio of a ML & systems engineer specializing in printing backends, large language models, and generative AI — interactive demos, architecture, and production-ready code.',
  keywords: ['ML Engineer', 'LLM', 'Printing Backend', 'Generative AI', 'RAG', 'Python', 'CUDA', 'Systems Engineer'],
  authors: [{ name: 'Girish Vurimi' }],
  creator: 'Girish Vurimi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://girishvurimi.dev',
    title: 'Girish Vurimi — ML Engineer, LLMs & Printing Backends',
    description: 'Interactive demos, architecture walkthroughs, and production ML/LLM engineering.',
    siteName: 'Girish Vurimi Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Girish Vurimi — ML Engineer',
    description: 'ML & Systems Engineer specializing in LLMs, printing backends, and generative AI.',
    creator: '@girishvurimi',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="bg-background text-slate-200 font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
