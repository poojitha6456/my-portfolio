import * as Icons from 'lucide-react';
import { skills } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-slate-50 dark:bg-white/[0.02]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="What I Work With"
          title="Skills & Technologies"
          description="A categorized overview of the languages, tools, and concepts I use to build software."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = (Icons[group.icon as keyof typeof Icons] ??
              Icons.Code2) as Icons.LucideIcon;
            return (
              <Reveal key={group.category} delay={0.07 * i}>
                <div className="card-surface group h-full p-6 hover:-translate-y-1.5 hover:shadow-glow transition-all duration-300">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display font-semibold">{group.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-slate-100 dark:bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-primary-100 dark:hover:bg-primary-500/20 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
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
