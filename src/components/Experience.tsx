import React from 'react';
import { Briefcase, Award, Calendar, MapPin, CheckCircle2, ShieldCheck, Sparkles, Building2 } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Experience: React.FC = () => {
  const { experiences, certifications } = profileData;

  return (
    <section id="experience" className="py-20 bg-slate-100/50 dark:bg-darkcard/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" /> Industry & Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Work Experience & <span className="gradient-text">Leadership Roles</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Professional internships, campus leadership as ICPC & GeeksforGeeks Campus Ambassador, and industry certifications.
          </p>
        </div>

        {/* Experience Timeline Grid */}
        <div className="space-y-8 max-w-4xl mx-auto mb-16">
          {experiences.map((exp, index) => (
            <div
              key={exp.company + exp.role}
              className="glass-card-hover rounded-2xl p-6 sm:p-8 relative overflow-hidden space-y-4"
            >
              {/* Type Badge */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-darkborder pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-md">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-brand-600 dark:text-brand-400 font-mono">
                      {exp.company}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs font-mono">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.duration}</span>
                  </span>
                  <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>{exp.location}</span>
                  </span>
                </div>
              </div>

              {/* Bullet points */}
              <div className="space-y-2">
                {exp.description.map((desc, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{desc}</span>
                  </div>
                ))}
              </div>

              {/* Skills Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {exp.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-darkbg text-slate-700 dark:text-slate-300 text-xs font-mono border border-slate-200/80 dark:border-darkborder"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Sub-section */}
        <div className="max-w-4xl mx-auto pt-8 border-t border-slate-200/80 dark:border-darkborder">
          <div className="text-center mb-8 space-y-2">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-500" /> Professional Certifications
            </h3>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Verified certifications in AWS Solutions Architecture, Algorithmic Efficiency, SQL/MongoDB, and AI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="glass-card rounded-xl p-4 flex items-start gap-3 border hover:border-brand-500/40 transition-colors"
              >
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold text-xs text-slate-900 dark:text-white leading-snug">
                    {cert.title}
                  </h4>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {cert.issuer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
