'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/ui/Button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen flex items-center justify-center pt-24 pb-16">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-8xl font-extrabold gradient-text mb-4">404</div>
          <h1 className="text-2xl font-bold text-slate-100 mb-3">Page not found</h1>
          <p className="text-muted mb-8">
            Looks like this page doesn't exist — or it got refactored into a better architecture.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/">
              <Button icon={<Home size={16} />}>Back to Home</Button>
            </Link>
            <Link href="/projects">
              <Button variant="secondary" icon={<ArrowLeft size={16} />}>View Projects</Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
