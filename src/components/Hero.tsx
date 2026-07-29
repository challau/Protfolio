import React from 'react';
import { FileText, ArrowRight, Github, Linkedin, Code2, Terminal, Award, BookOpen, MapPin, GraduationCap, Sparkles } from 'lucide-react';
import { profileData } from '../data/profileData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { personal, socials } = profileData;

  const socialIconMap: Record<string, React.ReactNode> = {
    Linkedin: <Linkedin className="w-5 h-5" />,
    Github: <Github className="w-5 h-5" />,
    Code2: <Code2 className="w-5 h-5 text-amber-500" />,
    Terminal: <Terminal className="w-5 h-5 text-blue-500" />,
    Award: <Award className="w-5 h-5 text-amber-600" />,
    BookOpen: <BookOpen className="w-5 h-5 text-emerald-500" />
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-500/20 via-indigo-500/15 to-purple-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-brand-400/10 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6">
          
          {/* Profile Photo Avatar with Animated Ring & Glowing Aura */}
          <div className="relative inline-block mx-auto mb-2 group">
            {/* Glowing Backdrop Aura */}
            <div className="absolute -inset-3 bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-600 rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 animate-pulse-glow" />

            {/* Floating Container */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1.5 bg-gradient-to-tr from-brand-500 via-indigo-500 to-purple-500 shadow-2xl animate-float">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-darkbg bg-slate-200 dark:bg-darkcard shadow-inner">
                <img
                  src={personal.avatarUrl}
                  alt={personal.name}
                  className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>

              {/* Online / Active Badge */}
              <div className="absolute bottom-2 right-2 p-1.5 rounded-full bg-white dark:bg-darkbg shadow-lg border border-slate-200 dark:border-darkborder" title="Active SDE Candidate">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 block animate-pulse" />
              </div>
            </div>
          </div>

          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-600 dark:text-brand-400 text-xs font-semibold font-mono tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for SDE Internships & Opportunities</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Hi, I'm <span className="gradient-text">{personal.name}</span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200 flex flex-wrap items-center justify-center gap-2">
            <span>{personal.title}</span>
          </h2>

          {/* Institution Badge */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-brand-500" />
              <span>{personal.institution}, Bangalore</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>{personal.location}</span>
            </div>
          </div>

          {/* Brief Bio */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            AI Engineer & Full-Stack Developer building production-ready <strong className="text-slate-900 dark:text-white font-semibold">AI Agents</strong> and scalable <strong className="text-slate-900 dark:text-white font-semibold">Full Stack Systems</strong>. Creator of <strong className="text-slate-900 dark:text-white font-semibold">AI Opportunity Scout</strong> & <strong className="text-slate-900 dark:text-white font-semibold">ContentFlow AI</strong>. Competitive programmer in <strong className="text-slate-900 dark:text-white font-semibold">C++</strong>.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 w-full max-w-md sm:max-w-none mx-auto">
            <button
              onClick={onOpenResume}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-semibold shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FileText className="w-5 h-5" />
              <span>View ATS Resume</span>
            </button>

            <a
              href="#projects"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-darkcard border border-slate-200 dark:border-darkborder hover:border-brand-500/50 text-slate-800 dark:text-slate-200 font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 text-brand-500" />
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-brand-500 dark:hover:text-brand-400 font-medium text-sm transition-colors"
            >
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Social Icons Row */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mr-2">PROFILES:</span>
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-darkcard border border-slate-200 dark:border-darkborder hover:border-brand-500/60 hover:text-brand-500 dark:hover:text-brand-400 hover:-translate-y-1 transition-all duration-200 shadow-sm"
                title={`${social.name} (${social.handle})`}
                aria-label={social.name}
              >
                {socialIconMap[social.icon] || <Code2 className="w-5 h-5" />}
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
