import * as Icons from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useCountUp } from '../../hooks/useCountUp';

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  icon: keyof typeof Icons;
  decimals?: number;
}

export default function StatCard({ label, value, suffix = '', icon, decimals = 0 }: StatCardProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const count = useCountUp({ end: value, start: inView, decimals });
  const Icon = (Icons[icon] ?? Icons.Star) as Icons.LucideIcon;

  return (
    <div
      ref={ref}
      className="card-surface flex flex-col items-center gap-3 px-6 py-8 text-center hover:-translate-y-1 transition-transform duration-300"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">
        <Icon size={22} />
      </div>
      <p className="font-display text-3xl sm:text-4xl font-bold gradient-text">
        {count}
        {suffix}
      </p>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</p>
    </div>
  );
}
