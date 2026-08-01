import * as Icons from 'lucide-react';
import { currentlyLearning } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function CurrentlyLearning() {
  return (
    <section className="section-padding bg-white dark:bg-surface-dark">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Growth Mindset"
          title="Currently Learning"
          description="What I'm actively investing time in right now."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {currentlyLearning.map((item, i) => {
            const Icon = (Icons[item.icon as keyof typeof Icons] ??
              Icons.Sparkles) as Icons.LucideIcon;
            return (
              <Reveal key={item.title} delay={0.1 * i}>
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 p-[1px] hover:-translate-y-1.5 transition-transform duration-300">
                  <div className="h-full rounded-2xl bg-white dark:bg-surface-dark p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 text-white">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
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
