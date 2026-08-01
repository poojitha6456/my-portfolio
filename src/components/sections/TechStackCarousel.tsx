import {
  SiC,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiLatex,
  SiOpenjdk,
  SiPython,
  SiSqlite,
  SiStreamlit,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

const techs = [
  { name: 'Python', Icon: SiPython, color: '#3776AB' },
  { name: 'Java', Icon: SiOpenjdk, color: '#f89820' },
  { name: 'C', Icon: SiC, color: '#A8B9CC' },
  { name: 'SQLite', Icon: SiSqlite, color: '#003B57' },
  { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', Icon: SiCss, color: '#1572B6' },
  { name: 'Streamlit', Icon: SiStreamlit, color: '#FF4B4B' },
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'GitHub', Icon: SiGithub, color: '#181717' },
  { name: 'VS Code', Icon: VscVscode, color: '#007ACC' },
  { name: 'LaTeX', Icon: SiLatex, color: '#008080' },
];

const doubled = [...techs, ...techs];

export default function TechStackCarousel() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-white/[0.02] overflow-hidden">
      <div className="container-custom">
        <SectionHeading eyebrow="Toolbelt" title="Technology Stack" />
      </div>

      <Reveal>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-slate-50 dark:from-white/[0.02] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-slate-50 dark:from-white/[0.02] to-transparent" />

          <div className="flex w-max animate-marquee gap-4">
            {doubled.map(({ name, Icon, color }, i) => (
              <div
                key={`${name}-${i}`}
                className="card-surface flex min-w-[140px] flex-col items-center gap-3 px-6 py-6 hover:-translate-y-1 transition-transform duration-300"
              >
                <Icon size={32} color={color} />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
