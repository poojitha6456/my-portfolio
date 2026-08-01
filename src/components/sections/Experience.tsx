import { Briefcase } from 'lucide-react';
import { experience } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

const typeColors: Record<string, string> = {
  Internship: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  Mentorship: 'bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300',
  Leadership: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  Training: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-white dark:bg-surface-dark">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Where I've Contributed"
          title="Experience & Programs"
          description="Internships, mentorships, leadership roles, and training programs that have shaped my growth."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-accent-400 via-accent-300 to-transparent dark:from-accent-500 dark:via-accent-500/40" />

          <div className="space-y-6">
            {experience.map((exp, i) => (
              <Reveal key={exp.id} delay={0.08 * i}>
                <div className="relative flex gap-6">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-primary-600 text-white shadow-glow">
                    <Briefcase size={16} />
                  </div>
                  <div className="card-surface flex-1 p-5 hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                          typeColors[exp.type] ??
                          'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300'
                        }`}
                      >
                        {exp.type}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {exp.duration}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-base">{exp.role}</h3>
                    <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">
                      {exp.organization}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
