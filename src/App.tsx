import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { CodingProfiles } from './components/CodingProfiles';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { StarryBackground } from './components/StarryBackground';

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-darkbg text-slate-800 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-brand-500 selection:text-white overflow-x-hidden">
      {/* Animated Starfield Background */}
      <StarryBackground />

      {/* Navigation */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Experience />
        <Skills />
        <CodingProfiles />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Interactive AI Assistant Toy Widget */}
      <AIAssistantWidget />
    </div>
  );
};

export default App;
