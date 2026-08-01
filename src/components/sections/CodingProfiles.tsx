import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { codingProfiles, personalInfo } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="section-padding bg-white dark:bg-surface-dark">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Where I Code"
          title="Coding Profiles"
          description="Connect with me through my coding profiles and explore my projects and problem-solving journey."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          {codingProfiles.map((profile, i) => (
            <Reveal key={profile.id} delay={0.1 * i}>
              <a
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                className="card-surface group flex flex-col items-center gap-3 p-8 text-center hover:-translate-y-1.5 hover:shadow-glow transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 dark:from-white/10 dark:to-white/5 text-white"
                >
                  <Github size={26} />
                </motion.div>
                <h3 className="font-display font-semibold">{profile.platform}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{profile.username}</p>
                <span className="chip mt-1">{profile.stat}</span>
              </a>
            </Reveal>
          ))}

         
        </div>

        <p className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500">
          Explore my coding journey across GitHub, LeetCode, HackerRank, and CodeChef.
        </p>
      </div>
    </section>
  );
}
