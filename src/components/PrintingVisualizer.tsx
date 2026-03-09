'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, Clock, CheckCircle, Loader2, BarChart3, RefreshCw } from 'lucide-react';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type JobStatus = 'queued' | 'processing' | 'done' | 'error';

interface PrintJob {
  id: string;
  name: string;
  pages: number;
  priority: 'high' | 'normal' | 'low';
  status: JobStatus;
  progress: number;
  startedAt?: number;
  completedAt?: number;
}

const JOB_NAMES = [
  'Invoice_Q4_2024.pdf', 'Annual_Report.pdf', 'Contract_Draft.docx', 'Letter_Head_v3.pdf',
  'Employee_Handbook.pdf', 'Marketing_Brochure.pdf', 'Tax_Return_2024.pdf', 'Board_Presentation.pdf',
  'User_Manual_v8.pdf', 'Lab_Results.pdf',
];

function createJob(): PrintJob {
  return {
    id: Math.random().toString(36).slice(2, 8).toUpperCase(),
    name: JOB_NAMES[Math.floor(Math.random() * JOB_NAMES.length)],
    pages: Math.floor(Math.random() * 80) + 1,
    priority: (['high', 'normal', 'low'] as const)[Math.floor(Math.random() * 3)],
    status: 'queued',
    progress: 0,
  };
}

const PRIORITY_COLOR = { high: 'text-danger border-danger/40', normal: 'text-primary border-primary/40', low: 'text-muted border-muted/30' };
const STATUS_COLOR: Record<JobStatus, string> = {
  queued: 'text-muted',
  processing: 'text-amber-400',
  done: 'text-success',
  error: 'text-danger',
};

export default function PrintingVisualizer() {
  const [jobs, setJobs] = useState<PrintJob[]>([]);
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState({ processed: 0, totalPages: 0, avgTime: 0 });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeRef = useRef<number[]>([]);

  const startSimulation = () => {
    setRunning(true);
    // Seed initial queue
    setJobs(Array.from({ length: 5 }, createJob));
  };

  const stopSimulation = () => {
    setRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const resetSimulation = () => {
    stopSimulation();
    setJobs([]);
    setStats({ processed: 0, totalPages: 0, avgTime: 0 });
    timeRef.current = [];
  };

  useEffect(() => {
    if (!running) return;

    intervalRef.current = setInterval(() => {
      setJobs((prev) => {
        let updated = [...prev];

        // Advance processing jobs
        updated = updated.map((j) => {
          if (j.status !== 'processing') return j;
          const inc = Math.random() * 18 + 4;
          const newProgress = Math.min(j.progress + inc, 100);
          if (newProgress >= 100) {
            const elapsed = Date.now() - (j.startedAt ?? Date.now());
            timeRef.current.push(elapsed);
            setStats((s) => ({
              processed: s.processed + 1,
              totalPages: s.totalPages + j.pages,
              avgTime: Math.round(timeRef.current.reduce((a, b) => a + b, 0) / timeRef.current.length / 1000),
            }));
            return { ...j, progress: 100, status: 'done', completedAt: Date.now() };
          }
          return { ...j, progress: newProgress };
        });

        // Start a queued job if < 2 processing AND there are queued
        const processing = updated.filter((j) => j.status === 'processing').length;
        if (processing < 2) {
          const queued = updated.find((j) => j.status === 'queued');
          if (queued) {
            updated = updated.map((j) => j.id === queued.id ? { ...j, status: 'processing' as JobStatus, startedAt: Date.now() } : j);
          }
        }

        // Add a new job occasionally
        if (Math.random() < 0.3 && updated.filter((j) => j.status === 'queued').length < 4) {
          updated = [...updated, createJob()];
        }

        // Remove old done jobs (keep last 5)
        const done = updated.filter((j) => j.status === 'done');
        if (done.length > 5) {
          const oldest = done[0];
          updated = updated.filter((j) => j.id !== oldest.id);
        }

        return updated;
      });
    }, 500);

    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running]);

  const queued = jobs.filter((j) => j.status === 'queued');
  const processing = jobs.filter((j) => j.status === 'processing');
  const done = jobs.filter((j) => j.status === 'done').slice(-5);

  return (
    <div className="flex flex-col gap-6">
      {/* Controls */}
      <div className="flex items-center gap-3 flex-wrap">
        {!running ? (
          <Button onClick={startSimulation} icon={<Printer size={16} />}>Start Simulation</Button>
        ) : (
          <Button variant="secondary" onClick={stopSimulation}>Pause</Button>
        )}
        <Button variant="ghost" icon={<RefreshCw size={15} />} onClick={resetSimulation}>Reset</Button>
        {running && (
          <span className="flex items-center gap-1.5 text-xs text-success">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            Simulation running
          </span>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Processed', value: stats.processed, icon: CheckCircle, color: 'text-success' },
          { label: 'Total Pages', value: stats.totalPages, icon: BarChart3, color: 'text-primary' },
          { label: 'Avg Time (s)', value: stats.avgTime || '—', icon: Clock, color: 'text-accent' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-3 flex flex-col gap-1">
            <Icon size={16} className={color} />
            <span className="text-2xl font-bold text-slate-100">{value}</span>
            <span className="text-xs text-muted">{label}</span>
          </div>
        ))}
      </div>

      {/* Queue visualization */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Queued */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted mb-3 flex items-center gap-2">
            <Clock size={13} /> Queue ({queued.length})
          </h4>
          <div className="flex flex-col gap-2 min-h-[80px]">
            <AnimatePresence>
              {queued.map((job) => (
                <motion.div key={job.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }}
                  className="card px-3 py-2 flex items-center gap-2"
                >
                  <span className={cn('text-xs font-bold border rounded px-1', PRIORITY_COLOR[job.priority])}>{job.priority[0].toUpperCase()}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-300 truncate">{job.name}</p>
                    <p className="text-xs text-muted">{job.pages}pp</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {!running && queued.length === 0 && <p className="text-xs text-muted italic">Start simulation to see jobs</p>}
          </div>
        </div>

        {/* Processing */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3 flex items-center gap-2">
            <Loader2 size={13} className="animate-spin" /> Processing ({processing.length})
          </h4>
          <div className="flex flex-col gap-3 min-h-[80px]">
            <AnimatePresence>
              {processing.map((job) => (
                <motion.div key={job.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="card px-3 py-3"
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <p className="text-xs text-slate-300 truncate max-w-[70%]">{job.name}</p>
                    <span className="text-xs text-amber-400 font-mono">{Math.round(job.progress)}%</span>
                  </div>
                  <div className="h-1.5 bg-background rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      animate={{ width: `${job.progress}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  <p className="text-xs text-muted mt-1">{job.pages}pp · {job.priority}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Completed */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-success mb-3 flex items-center gap-2">
            <CheckCircle size={13} /> Completed (last 5)
          </h4>
          <div className="flex flex-col gap-2">
            <AnimatePresence>
              {done.reverse().map((job) => (
                <motion.div key={job.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  className="card px-3 py-2 flex items-center gap-2 border-success/15"
                >
                  <CheckCircle size={13} className="text-success shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-300 truncate">{job.name}</p>
                    <p className="text-xs text-muted">{job.pages}pp · done</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
