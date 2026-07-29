import React from 'react';
import { Code, Layout, Server, Database, Cpu, Wrench, Sparkles } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Skills: React.FC = () => {
  const { skills } = profileData;

  const categoryIconMap: Record<string, React.ReactNode> = {
    Code: <Code className="w-5 h-5 text-brand-500" />,
    Layout: <Layout className="w-5 h-5 text-indigo-500" />,
    Server: <Server className="w-5 h-5 text-purple-500" />,
    Database: <Database className="w-5 h-5 text-blue-500" />,
    Cpu: <Cpu className="w-5 h-5 text-emerald-500" />,
    Wrench: <Wrench className="w-5 h-5 text-amber-500" />
  };

  return (
    <section id="skills" className="py-20 bg-slate-100/50 dark:bg-darkcard/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Technical Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Languages, Frameworks & <span className="gradient-text">Developer Stack</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Curated list of technical proficiencies across algorithms, full-stack architecture, AI agent frameworks, and database design.
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category) => (
            <div
              key={category.title}
              className="glass-card rounded-2xl p-6 space-y-5 hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Category Title Header */}
                <div className="flex items-center gap-3 border-b border-slate-200 dark:border-darkborder pb-4 mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-darkbg border border-slate-200 dark:border-darkborder">
                    {categoryIconMap[category.iconName]}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List with Progress Bars */}
                <div className="space-y-3.5">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-medium">
                        <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                          {skill.name}
                          {skill.highlight && (
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500" title="Core Specialty" />
                          )}
                        </span>
                        <span className="text-slate-500 font-mono text-[11px]">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-600 via-indigo-500 to-purple-500 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tag Badge */}
              <div className="pt-3 flex flex-wrap gap-1.5">
                {category.skills.map((s) => (
                  <span
                    key={s.name}
                    className="px-2 py-0.5 rounded bg-slate-100 dark:bg-darkbg text-slate-600 dark:text-slate-400 text-[11px] font-mono border border-slate-200/60 dark:border-darkborder"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
