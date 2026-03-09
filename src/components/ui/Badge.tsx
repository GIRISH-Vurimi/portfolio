import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'success' | 'muted';
  className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-primary/10 text-primary border-primary/20',
    accent: 'bg-accent/10 text-violet-300 border-accent/20',
    success: 'bg-success/10 text-emerald-300 border-success/20',
    muted: 'bg-white/5 text-muted border-white/10',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border tracking-wide',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
