import React from 'react';
import { GraduationCap, Calendar, MapPin, BookOpen, CheckCircle2, Award } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Education: React.FC = () => {
  const { personal } = profileData;

  const coursework = [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (C++/Java)',
    'Database Management Systems (DBMS & SQL)',
    'Operating Systems & Kernel Concepts',
    'Computer Networks & Protocols',
    'Artificial Intelligence & Machine Learning',
    'Software Engineering & System Design',
    'Web Architecture & REST APIs'
  ];

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" /> Academic Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Education & <span className="gradient-text">Core Learning</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Formal computer science education laying a strong theoretical and practical engineering foundation.
          </p>
        </div>

        {/* Education Highlight Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-6 sm:p-10 space-y-8 relative overflow-hidden">
            
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-darkborder pb-6">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-lg">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {personal.institution}
                  </h3>
                  <div className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                    {personal.degree}
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {personal.major}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1 bg-slate-100 dark:bg-darkbg px-3 py-1.5 rounded-lg border border-slate-200 dark:border-darkborder">
                  <Calendar className="w-3.5 h-3.5 text-brand-500" />
                  <span>Graduation: {personal.expectedGraduation}</span>
                </span>
                <span className="flex items-center gap-1 bg-brand-500/10 text-brand-600 dark:text-brand-400 px-3 py-1 rounded-lg border border-brand-500/20 font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>{personal.currentYear}</span>
                </span>
                <span className="flex items-center gap-1 text-slate-400 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span>{personal.location}</span>
                </span>
              </div>
            </div>

            {/* Coursework & Focus */}
            <div className="space-y-4">
              <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand-500" /> Relevant Coursework & Focus Areas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coursework.map((course) => (
                  <div
                    key={course}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-darkbg/60 border border-slate-200/80 dark:border-darkborder text-xs text-slate-700 dark:text-slate-300 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
