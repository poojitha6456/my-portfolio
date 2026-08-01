import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { useState } from 'react';
import type { projects } from '../../data/resumeData';

type Project = (typeof projects)[number];

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="card-surface group overflow-hidden hover:shadow-glow transition-shadow duration-500"
    >
      <div className="relative h-52 sm:h-60 overflow-hidden bg-gradient-to-br from-primary-100 via-primary-50 to-accent-100 dark:from-primary-900/40 dark:via-primary-950/40 dark:to-accent-900/30">
        <div className="absolute inset-0 flex items-center justify-center">
          <Layers
            size={72}
            className="text-primary-400/40 dark:text-primary-300/20 group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/50 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur">
          Image Placeholder
        </span>
        {project.featured && (
          <span className="absolute top-3 left-3 rounded-full bg-primary-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white shadow">
            Featured
          </span>
        )}
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-display text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description}
        </p>

        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
        >
          {expanded ? 'Show less' : 'View details'}
        </button>

        <motion.div
          initial={false}
          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="pt-4 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">
                Problem Statement
              </p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {project.problem}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
                Key Features
              </p>
              <ul className="space-y-1.5">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">
                Architecture Overview
              </p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {project.architecture}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="rounded-md bg-slate-100 dark:bg-white/[0.06] px-2.5 py-1 text-[11px] font-mono text-slate-600 dark:text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary flex-1 justify-center !py-2.5 text-sm"
          >
            <Github size={16} /> GitHub
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="btn-primary flex-1 justify-center !py-2.5 text-sm"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          ) : (
            <button
              disabled
              className="flex-1 justify-center inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 dark:border-white/15 px-4 py-2.5 text-sm font-medium text-slate-400 dark:text-slate-500 cursor-not-allowed"
              title="Live demo not deployed yet"
            >
              <ExternalLink size={16} /> Demo Soon
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
