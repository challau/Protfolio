import React from 'react';
import { X, Printer, ExternalLink, FileText, CheckCircle } from 'lucide-react';
import { profileData } from '../data/profileData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const { personal, experiences, certifications } = profileData;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-darkcard border border-slate-200 dark:border-darkborder rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-darkbg">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 rounded-xl bg-brand-500/10 text-brand-500">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm sm:text-lg text-slate-900 dark:text-white">
                ATS-Optimized Resume Preview
              </h3>
              <span className="text-[11px] sm:text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Target Score: 95+ ATS Match
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content / Printable Document Frame */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-10 space-y-6 text-slate-800 dark:text-slate-200 font-sans text-sm">
          
          {/* Header */}
          <div className="text-center border-b border-slate-200 dark:border-darkborder pb-4 space-y-1">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase font-heading">
              {personal.name}
            </h1>
            <p className="text-xs font-semibold text-brand-600 dark:text-brand-400">
              Full-Stack Intern @ Oasis Infobyte | ICPC & GFG Campus Ambassador | SDE Candidate
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 dark:text-slate-400 font-mono pt-1">
              <span>📍 Greater Bengaluru Area, India</span> |
              <span>📞 +91 6281211993</span> |
              <span>✉️ {personal.email}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-mono pt-1 text-brand-600 dark:text-brand-400">
              <a href="https://www.linkedin.com/in/challa-uday-kumar-33a244330/" target="_blank" className="hover:underline">LinkedIn</a>
              <a href="https://github.com/challau" target="_blank" className="hover:underline">GitHub</a>
              <a href="https://leetcode.com/u/challaudaykumar/" target="_blank" className="hover:underline">LeetCode</a>
              <a href="https://codeforces.com/profile/uday_666z" target="_blank" className="hover:underline">Codeforces</a>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-darkborder pb-1 font-mono">
              WORK EXPERIENCE & LEADERSHIP
            </h2>
            {experiences.map((exp) => (
              <div key={exp.company + exp.role} className="space-y-1">
                <div className="flex justify-between font-semibold text-slate-900 dark:text-white text-xs">
                  <span>{exp.company} — {exp.role}</span>
                  <span>{exp.duration}</span>
                </div>
                <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
                  {exp.description.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-darkborder pb-1 font-mono">
              EDUCATION
            </h2>
            <div className="flex justify-between font-semibold text-slate-900 dark:text-white text-xs">
              <span>{personal.institution}</span>
              <span>August 2024 – May 2028</span>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 italic">
              {personal.degree} - {personal.major} (3rd Year Student)
            </div>
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Sri Chaitanya College of Education (Intermediate MPC)</span>
              <span>May 2022 – April 2024</span>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-darkborder pb-1 font-mono">
              TECHNICAL SKILLS
            </h2>
            <div className="grid grid-cols-1 gap-1 text-xs">
              <div><strong>Languages:</strong> C++, Python, JavaScript, TypeScript, Java, SQL</div>
              <div><strong>Frontend:</strong> React, Next.js, MERN Stack, HTML5, CSS3, Tailwind CSS, Vite</div>
              <div><strong>Backend & Real-Time:</strong> FastAPI, Node.js, Express.js, Socket.IO, REST APIs</div>
              <div><strong>AI / ML & IoT:</strong> AI Agents, PyTorch, LLM Integrations, ESP32 IoT Data Streams</div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-darkborder pb-1 font-mono">
              CERTIFICATIONS & ACHIEVEMENTS
            </h2>
            <ul className="list-disc pl-5 text-xs text-slate-700 dark:text-slate-300 space-y-1">
              {certifications.map((c) => (
                <li key={c.title}><strong>{c.title}:</strong> {c.issuer}</li>
              ))}
              <li><strong>3x Hackathon Builder:</strong> Projects deployed on HuggingFace Spaces & Vercel.</li>
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-darkbg flex justify-between items-center text-xs text-slate-500">
          <span>Formatted according to top ATS parser specifications.</span>
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-600 dark:text-brand-400 font-semibold hover:underline flex items-center gap-1"
          >
            <span>Open Printable Version</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

      </div>
    </div>
  );
};
