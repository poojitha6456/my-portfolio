import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found | Siripuram Poojitha" path="/404" />
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white dark:bg-surface-dark px-6 text-center">
        <div className="absolute inset-0 bg-hero-gradient-light dark:bg-hero-gradient-dark" />
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative font-display text-8xl sm:text-9xl font-bold gradient-text"
        >
          404
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mt-4 max-w-md text-slate-600 dark:text-slate-400"
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative mt-8"
        >
          <Link to="/" className="btn-primary">
            <Home size={18} /> Back to Home
          </Link>
        </motion.div>
      </div>
    </>
  );
}
