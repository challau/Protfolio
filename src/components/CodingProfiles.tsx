import React from 'react';
import { ExternalLink, Code2, Terminal, Award, BookOpen, Github, Trophy } from 'lucide-react';
import { profileData, CodingProfile } from '../data/profileData';

export const CodingProfiles: React.FC = () => {
  const { codingProfiles } = profileData;

  const iconMap: Record<string, React.ReactNode> = {
    Code2: <Code2 className="w-6 h-6 text-amber-500" />,
    Terminal: <Terminal className="w-6 h-6 text-blue-500" />,
    Award: <Award className="w-6 h-6 text-amber-600" />,
    BookOpen: <BookOpen className="w-6 h-6 text-emerald-500" />,
    Github: <Github className="w-6 h-6 text-purple-500" />
  };

  return (
    <section id="coding-profiles" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" /> Algorithmic Excellence
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Competitive Programming & <span className="gradient-text">Coding Profiles</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Active competitive coding profiles showcasing problem-solving consistency, data structures mastery, and open-source contributions.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {codingProfiles.map((profile: CodingProfile) => (
            <a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group glass-card rounded-2xl p-5 sm:p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl border bg-gradient-to-br ${profile.color}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-white dark:bg-darkbg shadow-sm border border-slate-200 dark:border-darkborder group-hover:scale-110 transition-transform">
                    {iconMap[profile.icon] || <Code2 className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
                      {profile.platform}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      @{profile.username}
                    </p>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-white/80 dark:bg-darkbg/80 text-slate-600 dark:text-slate-300 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 leading-relaxed font-sans">
                {profile.ratingText}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 dark:border-darkborder/60 text-xs font-mono">
                <span className="text-brand-600 dark:text-brand-400 font-semibold">
                  {profile.solvedCountText || 'Active Profile'}
                </span>
                <span className="text-slate-400 group-hover:underline">Visit Profile &rarr;</span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
