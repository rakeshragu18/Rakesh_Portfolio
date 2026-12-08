import { useEffect, useState } from 'react';
import { NAV_ITEMS } from './data/portfolioData';
import { useResumeAvailability } from './hooks/useResumeAvailability';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { NotFound } from './components/NotFound';
import { RockyChatbot } from './components/RockyChatbot';

const VALID_ROOT_PATHS = new Set(['/', '/index.html']);

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState<string>('home');
  const { isAvailable: resumeAvailable } = useResumeAvailability();

  const isNotFound = !VALID_ROOT_PATHS.has(pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isNotFound) {
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isNotFound]);

  const handleReturnHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (sectionId: string) => {
    if (isNotFound) {
      window.history.pushState({}, '', `/#${sectionId}`);
      setPathname('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);
    }
    setActiveSection(sectionId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-black focus:text-white focus:rounded-[8px] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={isNotFound ? '' : activeSection}
        resumeAvailable={resumeAvailable}
        onNavigate={handleNavigate}
      />

      {isNotFound ? (
        <NotFound onReturnHome={handleReturnHome} />
      ) : (
        <main id="main-content" className="flex-1">
          <Hero resumeAvailable={resumeAvailable} />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <ResumeSection />
          <Contact resumeAvailable={resumeAvailable} />
        </main>
      )}

            {!isNotFound && <RockyChatbot />}

      <Footer />
      <BackToTop />
    </div>
  );
}
