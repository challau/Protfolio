import React from 'react';
import { User, Target, GraduationCap, Award, Cpu, Code2, Globe } from 'lucide-react';
import { profileData } from '../data/profileData';

export const About: React.FC = () => {
  const { personal, coreCompetencies } = profileData;

  const highlights = [
    {
      title: "Academic Excellence",
      subtitle: "B.Tech CSE Core (2024–2028)",
      desc: "3rd Year CSE student at Dayananda Sagar University, Bangalore, focusing on algorithms, operating systems, and DBMS.",
      icon: <GraduationCap className="w-6 h-6 text-brand-500" />
    },
    {
      title: "Full Stack & Systems",
      subtitle: "Production-Ready Architecture",
      desc: "Architecting backend microservices with FastAPI/Node.js and modern client applications with React and Next.js.",
      icon: <Globe className="w-6 h-6 text-indigo-500" />
    },
    {
      title: "AI & Agent Development",
      subtitle: "Autonomous Workflows",
      desc: "Designing tool-calling LLM pipelines, autonomous agents, prompt engineering, and structured multi-agent coordination.",
      icon: <Cpu className="w-6 h-6 text-purple-500" />
    },
    {
      title: "Competitive Programmer",
      subtitle: "C++ & Algorithmic DSA",
      desc: "Active competitive programmer in C++ across LeetCode, Codeforces, CodeChef, and GeeksforGeeks with strong algorithmic intuition.",
      icon: <Code2 className="w-6 h-6 text-amber-500" />
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" /> About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Engineering High-Performance <span className="gradient-text">Software & AI Systems</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            A comprehensive look into my background, academic journey, technical philosophy, and SDE aspirations.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Bio & Objectives Card (7 cols) */}
          <div className="lg:col-span-7 space-y-6 glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-darkborder pb-4">
              <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-500">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Developer Profile & Mission
                </h3>
                <span className="text-xs font-mono text-slate-500">Computer Science & Engineering</span>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
              {personal.aboutText}
            </p>

            <div className="p-4 rounded-xl bg-slate-100/80 dark:bg-darkbg/80 border border-slate-200 dark:border-darkborder space-y-2">
              <h4 className="font-semibold text-sm text-brand-600 dark:text-brand-400 flex items-center gap-2">
                <Award className="w-4 h-4" /> Career Objectives
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {personal.goalText}
              </p>
            </div>

            {/* Core Competencies List */}
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                Key Skill Pillars
              </h4>
              <div className="flex flex-wrap gap-2">
                {coreCompetencies.map((comp) => (
                  <div
                    key={comp}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-darkbg text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-200/80 dark:border-darkborder"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Highlights Grid (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass-card-hover rounded-2xl p-5 flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-darkbg border border-slate-200 dark:border-darkborder flex-shrink-0">
                  {item.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    {item.title}
                  </h4>
                  <div className="text-xs font-mono text-brand-600 dark:text-brand-400">
                    {item.subtitle}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
