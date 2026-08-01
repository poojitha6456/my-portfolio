import { featuredStats } from '../../data/resumeData';
import StatCard from '../ui/StatCard';

export default function FeaturedHighlights() {
  return (
    <section className="relative -mt-1 bg-white dark:bg-surface-dark py-16">
      <div className="container-custom">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {featuredStats.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              icon={stat.icon as never}
              decimals={stat.label === 'Current CGPA' ? 2 : 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
