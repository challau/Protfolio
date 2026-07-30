import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Github, Sparkles, Cpu, Layers, Terminal } from 'lucide-react';
import { profileData, Project } from '../data/profileData';

export const Projects: React.FC = () => {
  const { projects } = profileData;
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'AI Agents', 'Full Stack'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-slate-100/50 dark:bg-darkcard/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" /> Featured Engineering
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Projects & <span className="gradient-text">Production Applications</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Architected software systems ranging from AI agent swarms to full stack collaborative platforms and low-latency sandboxes.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-md shadow-brand-500/20'
                  : 'bg-white dark:bg-darkcard border border-slate-200 dark:border-darkborder text-slate-600 dark:text-slate-300 hover:border-brand-500/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project: Project) => (
            <div
              key={project.id}
              className="glass-card-hover rounded-2xl flex flex-col justify-between overflow-hidden group border border-slate-200/80 dark:border-darkborder bg-white dark:bg-darkcard/40 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Project Screenshot Banner Header */}
              {project.imageUrl && (
                <div className="relative w-full h-52 sm:h-60 overflow-hidden bg-slate-950">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Top Floating Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-brand-400 border border-brand-500/30 text-xs font-mono font-medium shadow-md">
                      <Sparkles className="w-3 h-3 text-brand-400" />
                      {project.category}
                    </span>
                  </div>

                  {/* Bottom Action Bar on Image */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur-md text-slate-300 border border-white/10 text-[11px] font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live Application
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-slate-900/90 backdrop-blur-md text-slate-300 hover:text-white border border-white/10 hover:border-brand-500/50 transition-colors shadow-lg"
                        title="View GitHub Repository"
                        aria-label="View GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-semibold font-mono flex items-center gap-1.5 shadow-lg shadow-brand-600/30 hover:scale-105 transition-all"
                          title="View Live Application"
                          aria-label="View Live Application"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {!project.imageUrl && (
                        <span className="inline-block px-2.5 py-1 rounded-md bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-2">
                          {project.category}
                        </span>
                      )}
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    {!project.imageUrl && (
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-slate-100 dark:bg-darkbg text-slate-700 dark:text-slate-300 hover:text-brand-500 border border-slate-200 dark:border-darkborder transition-colors"
                          title="View GitHub Repository"
                          aria-label="View GitHub Repository"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 hover:bg-brand-500 hover:text-white border border-brand-500/30 transition-all"
                            title="View Live Demo"
                            aria-label="View Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Metrics Highlight */}
                  {project.metrics && (
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Metric: {project.metrics}</span>
                    </div>
                  )}
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-darkborder">
                  <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    Technologies Used
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-darkbg text-slate-700 dark:text-slate-300 text-xs font-mono border border-slate-200/60 dark:border-darkborder"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
