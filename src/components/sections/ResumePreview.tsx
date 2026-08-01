import { Download, FileText } from 'lucide-react';
import { personalInfo } from '../../data/resumeData';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function ResumePreview() {
  return (
    <section id="resume" className="section-padding bg-slate-50 dark:bg-white/[0.02]">
      <div className="container-custom max-w-4xl">
        <SectionHeading
          eyebrow="Full Details"
          title="Resume"
          description="Preview my resume directly, or download a copy for your records."
        />

        <Reveal>
          <div className="card-surface overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-white/10 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                <FileText size={16} className="text-primary-500" />
                {personalInfo.name.replace(' ', '_')}_Resume.pdf
              </div>
              <a href={personalInfo.resumeUrl} download className="btn-primary !px-4 !py-2 text-xs">
                <Download size={14} /> Download
              </a>
            </div>
            <div className="aspect-[4/5] sm:aspect-[16/10] w-full bg-white dark:bg-white/[0.02]">
              <object
                data={personalInfo.resumeUrl}
                type="application/pdf"
                className="h-full w-full"
                aria-label="Resume PDF preview"
              >
                <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <FileText size={40} className="text-slate-300 dark:text-slate-600" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Your browser can&apos;t preview the PDF inline. Use the download button above to
                    view the resume.
                  </p>
                </div>
              </object>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
