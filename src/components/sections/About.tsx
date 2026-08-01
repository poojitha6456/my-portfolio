import * as Icons from 'lucide-react';
import { about } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function About() {
  return (
    <section id="about" className="section-padding bg-slate-50 dark:bg-white/[0.02]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="About Me"
          title="Getting to know me"
          description="A quick look at who I am, what I care about, and where I'm headed."
        />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <div>
            <Reveal direction="right">
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                {about.intro}
              </p>
            </Reveal>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} direction="right" delay={0.1 * (i + 1)}>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{p}</p>
              </Reveal>
            ))}
            <Reveal direction="right" delay={0.4}>
              <div className="mt-6 rounded-2xl border border-primary-200/60 dark:border-primary-500/20 bg-primary-50/60 dark:bg-primary-500/[0.06] p-5">
                <p className="text-sm font-semibold text-primary-700 dark:text-primary-300 mb-1">
                  Career Goal
                </p>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {about.goals}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {about.highlights.map((h, i) => {
              const Icon = (Icons[h.icon as keyof typeof Icons] ?? Icons.Star) as Icons.LucideIcon;
              return (
                <Reveal key={h.label} delay={0.1 * i}>
                  <div className="card-surface flex flex-col items-center gap-2 p-6 text-center hover:-translate-y-1 hover:shadow-glow transition-all duration-300">
                    <Icon size={24} className="text-primary-500 dark:text-primary-400" />
                    <p className="font-display text-2xl font-bold gradient-text">{h.value}</p>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {h.label}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.strengths.map((s, i) => (
            <Reveal key={s.title} delay={0.08 * i}>
              <div className="card-surface h-full p-6 hover:-translate-y-1 transition-transform duration-300">
                <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
