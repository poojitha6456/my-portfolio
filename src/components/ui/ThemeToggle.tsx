import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useThemeContext } from '../../hooks/useThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeContext();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-colors"
    >
      <motion.span
        initial={false}
        animate={{ rotate: isDark ? 0 : 180, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="absolute"
      >
        {isDark ? (
          <Moon size={18} className="text-primary-300" />
        ) : (
          <Sun size={18} className="text-primary-600" />
        )}
      </motion.span>
    </button>
  );
}
