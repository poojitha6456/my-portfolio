import { GraduationCap } from 'lucide-react';
import { education } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function Education() {
  return (
    <section id="education" className="section-padding bg-white dark:bg-surface-dark">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Academic Journey"
          title="Education"
          description="A consistent record of academic excellence across every stage of learning."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-primary-400 via-primary-300 to-transparent dark:from-primary-500 dark:via-primary-500/40 sm:left-1/2" />

          <div className="space-y-10">
            {education.map((edu, i) => (
              <Reveal key={edu.id} direction={i % 2 === 0 ? 'right' : 'left'} delay={0.1 * i}>
                <div
                  className={`relative flex flex-col gap-4 sm:flex-row sm:items-start ${
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-5 -translate-x-1/2 sm:left-1/2 top-1 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-glow z-10">
                    <GraduationCap size={18} />
                  </div>

                  <div className="ml-16 sm:ml-0 sm:w-1/2 sm:px-8">
                    <div className="card-surface p-6 hover:-translate-y-1 transition-transform duration-300">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">
                          {edu.duration}
                        </span>
                        {edu.current && <span className="chip !py-0.5 !text-[10px]">Current</span>}
                      </div>
                      <h3 className="font-display text-lg font-bold">{edu.institution}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        {edu.degree}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        CGPA:{' '}
                        <span className="text-primary-600 dark:text-primary-400">{edu.cgpa}</span>
                      </p>

                      {edu.coursework.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {edu.coursework.map((c) => (
                            <span key={c} className="chip">
                              {c}
                            </span>
                          ))}
                        </div>
                      )}

                      {edu.achievements.length > 0 && (
                        <ul className="mt-3 space-y-1">
                          {edu.achievements.map((a) => (
                            <li
                              key={a}
                              className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5"
                            >
                              <span className="mt-1 h-1 w-1 rounded-full bg-primary-500 shrink-0" />
                              {a}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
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
