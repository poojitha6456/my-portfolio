import * as Icons from 'lucide-react';
import { achievements } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding bg-slate-50 dark:bg-white/[0.02]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Recognition"
          title="Achievements & Activities"
          description="Scholarships, hackathons, competitions, and moments of recognition along the way."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = (Icons[a.icon as keyof typeof Icons] ?? Icons.Trophy) as Icons.LucideIcon;
            return (
              <Reveal key={a.id} delay={0.06 * i}>
                <div className="card-surface flex gap-4 p-5 hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">
                    <Icon size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-accent-600 dark:text-accent-400">
                      {a.category}
                    </span>
                    <h3 className="font-display font-semibold text-sm leading-snug mt-0.5 mb-1">
                      {a.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {a.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
