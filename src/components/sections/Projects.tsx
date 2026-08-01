import { projects } from '../../data/resumeData';
import SectionHeading from '../common/SectionHeading';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-slate-50 dark:bg-white/[0.02]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="My Work"
          title="Featured Projects"
          description="A closer look at what I've built — the problems they solve, how they're architected, and the technology behind them."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
