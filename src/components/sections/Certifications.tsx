import { Award, BadgeCheck, ExternalLink } from 'lucide-react';
import { certifications } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-white dark:bg-surface-dark">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Verified Learning"
          title="Certifications"
          description="Programs and credentials that reflect continuous, hands-on learning."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.id} delay={0.08 * i}>
              <div className="card-surface group relative overflow-hidden p-6 hover:-translate-y-1.5 hover:shadow-glow transition-all duration-300">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary-500/5 group-hover:scale-150 transition-transform duration-500" />
                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-glow">
                    <Award size={22} />
                  </div>
                  <h3 className="font-display font-semibold text-base leading-snug mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                    {cert.organization}
                  </p>
                  <p className="text-xs font-medium text-primary-600 dark:text-primary-400">
                    {cert.date}
                  </p>

                  {cert.credentialPlaceholder && (
                    <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                      <BadgeCheck size={14} />
                      <span>Credential link placeholder</span>
                      <ExternalLink size={12} className="ml-auto" />
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
