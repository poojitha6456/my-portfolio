import { Github } from 'lucide-react';
import { personalInfo } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function GitHubActivity() {
  return (
    <section className="section-padding bg-white dark:bg-surface-dark">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Open Source"
          title="GitHub"
          description="Explore my repositories, projects, and open-source contributions."
        />

        <Reveal>
          <div className="card-surface p-8 md:p-10 max-w-4xl mx-auto">
            <div className="flex items-center gap-5 mb-6">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center text-white">
                <Github size={34} />
              </div>

              <div>
                <h3 className="text-3xl font-bold">GitHub Profile</h3>
                <p className="text-slate-500 dark:text-slate-400">
                  @{personalInfo.githubUsername}
                </p>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-8 mb-8">
              I actively build software projects, practice Data Structures &
              Algorithms, and continuously improve my development skills.
              Explore my GitHub repositories to see my work in Python, Java,
              AI/ML, Web Development, and other technologies.
            </p>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Explore My GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}