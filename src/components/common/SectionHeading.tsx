import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : 'text-left'}>
      <div className={`mb-14 ${align === 'center' ? 'mx-auto max-w-2xl' : ''}`}>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2 className="section-heading">{title}</h2>
        {description && (
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
