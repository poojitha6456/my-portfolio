import SEO from '../components/common/SEO';
import About from '../components/sections/About';
import Achievements from '../components/sections/Achievements';
import Certifications from '../components/sections/Certifications';
import CodingProfiles from '../components/sections/CodingProfiles';
import Contact from '../components/sections/Contact';
import CurrentlyLearning from '../components/sections/CurrentlyLearning';
import Education from '../components/sections/Education';
import Experience from '../components/sections/Experience';
import FAQ from '../components/sections/FAQ';
import FeaturedHighlights from '../components/sections/FeaturedHighlights';
import GitHubActivity from '../components/sections/GitHubActivity';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import ResumePreview from '../components/sections/ResumePreview';
import Skills from '../components/sections/Skills';
import TechStackCarousel from '../components/sections/TechStackCarousel';


export default function HomePage() {
  return (
    <>
      <SEO />
      <Hero />
      <FeaturedHighlights />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <TechStackCarousel />
      <Certifications />
      <Achievements />
      <CodingProfiles />
      <GitHubActivity />
      <CurrentlyLearning />
      
      <ResumePreview />
      <FAQ />
      <Contact />
    </>
  );
}
