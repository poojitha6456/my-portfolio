import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { personalInfo } from '../../data/resumeData';
import { useTypingEffect } from '../../hooks/useTypingEffect';

export default function Hero() {
  const typed = useTypingEffect({ words: personalInfo.roles });

  const socials = [
    { icon: Github, href: personalInfo.github, label: 'GitHub' },
    { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 bg-white dark:bg-surface-dark"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient-light dark:bg-hero-gradient-dark" />
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary-400/20 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl animate-blob [animation-delay:4s]" />

      <div className="container-custom relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chip mb-6 inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Open to Internships &amp; SWE Roles
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight">
            Hi, I&apos;m{' '}
            <span className="gradient-text">
              {personalInfo.name.split(' ')[1] ?? personalInfo.firstName}
            </span>
          </h1>

          <div className="mt-3 h-10 sm:h-12 text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
            <span>{typed}</span>
            <span className="ml-1 inline-block w-[2px] animate-pulse bg-primary-500 h-6 sm:h-7 align-middle" />
          </div>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            {personalInfo.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href={personalInfo.resumeUrl} download className="btn-primary">
              <Download size={18} /> Download Resume
            </a>
            <a href="#contact" className="btn-secondary">
              <MessageCircle size={18} /> Get In Touch
            </a>
          </div>

          <div className="mt-9 flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-white hover:bg-primary-600 hover:border-primary-600 hover:-translate-y-0.5 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 lg:h-96 lg:w-96"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 to-accent-400 opacity-20 blur-2xl animate-float" />
          <div className="absolute inset-0 rounded-[2.5rem] border-2 border-dashed border-primary-300/40 dark:border-primary-500/20 animate-spin-slow" />
          <div className="relative flex h-[88%] w-[88%] items-center justify-center overflow-hidden rounded-[2rem] border-4 border-white dark:border-white/10 bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/40 dark:to-accent-900/30 shadow-2xl">
            <span className="font-display text-6xl sm:text-7xl font-bold text-primary-500/40 dark:text-primary-300/30">
              SP
            </span>
            <span className="absolute bottom-3 rounded-full bg-black/50 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur">
              Profile Placeholder
            </span>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-slate-400 sm:flex"
      >
        <span>Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
