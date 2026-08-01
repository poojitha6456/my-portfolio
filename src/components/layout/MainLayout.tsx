import type { ReactNode } from 'react';
import BackToTop from '../ui/BackToTop';
import CursorGlow from '../ui/CursorGlow';
import ScrollProgressBar from '../ui/ScrollProgressBar';
import Footer from './Footer';
import Navbar from './Navbar';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <CursorGlow />
      <ScrollProgressBar />
      <Navbar />
      <main className="relative z-[1]">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}
