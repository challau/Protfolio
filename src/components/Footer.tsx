import React from 'react';
import { ArrowUp, Github, Linkedin, Code2, Terminal, Award, BookOpen, Heart } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Footer: React.FC = () => {
  const { personal, socials } = profileData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialIconMap: Record<string, React.ReactNode> = {
    Linkedin: <Linkedin className="w-4 h-4" />,
    Github: <Github className="w-4 h-4" />,
    Code2: <Code2 className="w-4 h-4 text-amber-500" />,
    Terminal: <Terminal className="w-4 h-4 text-blue-500" />,
    Award: <Award className="w-4 h-4 text-amber-600" />,
    BookOpen: <BookOpen className="w-4 h-4 text-emerald-500" />
  };

  return (
    <footer className="bg-white dark:bg-darkcard border-t border-slate-200 dark:border-darkborder pt-12 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-darkborder">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white font-heading font-bold text-lg">
              UC
            </div>
            <div>
              <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base">
                {personal.name}
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                SDE Candidate & AI Agent Developer • DSU Bangalore
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-100 dark:bg-darkbg text-slate-600 dark:text-slate-300 hover:text-brand-500 dark:hover:text-brand-400 border border-slate-200 dark:border-darkborder transition-all"
                title={s.name}
                aria-label={s.name}
              >
                {socialIconMap[s.icon] || <Code2 className="w-4 h-4" />}
              </a>
            ))}
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-darkbg text-slate-700 dark:text-slate-300 hover:bg-brand-500 hover:text-white border border-slate-200 dark:border-darkborder text-xs font-mono font-medium transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <div>
            &copy; {new Date().getFullYear()} Challa Uday Kumar. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with React, TypeScript & Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
