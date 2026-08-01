import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-surface-dark"
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400/40" />
        <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-xl font-bold text-white font-display">
          SP
        </span>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-6 text-sm font-medium tracking-widest uppercase text-slate-500 dark:text-slate-400"
      >
        Loading Portfolio
      </motion.p>
    </motion.div>
  );
}
