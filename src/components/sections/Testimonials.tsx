import { Quote } from 'lucide-react';
import { testimonials } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function Testimonials() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-white/[0.02]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Kind Words"
          title="Testimonials"
          description="Placeholder testimonials — swap these for real feedback from mentors, professors, or teammates."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={0.1 * i}>
              <div className="card-surface relative h-full p-6 hover:-translate-y-1 transition-transform duration-300">
                <Quote className="text-primary-200 dark:text-primary-500/20" size={32} />
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 italic">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 dark:border-white/10 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-accent-400 text-xs font-bold text-white">
                    {t.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
