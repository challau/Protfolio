import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Linkedin, Github, Code2, Terminal, Award, BookOpen } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Contact: React.FC = () => {
  const { personal, socials } = profileData;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 4000);
  };

  const socialIconMap: Record<string, React.ReactNode> = {
    Linkedin: <Linkedin className="w-5 h-5 text-blue-500" />,
    Github: <Github className="w-5 h-5 text-purple-500" />,
    Code2: <Code2 className="w-5 h-5 text-amber-500" />,
    Terminal: <Terminal className="w-5 h-5 text-blue-400" />,
    Award: <Award className="w-5 h-5 text-amber-600" />,
    BookOpen: <BookOpen className="w-5 h-5 text-emerald-500" />
  };

  return (
    <section id="contact" className="py-20 bg-slate-100/50 dark:bg-darkcard/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" /> Contact & Connectivity
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Let's Build Something <span className="gradient-text">Extraordinary</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Open for SDE internship opportunities, technical collaborations, and software engineering projects.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Direct Details & Social Links (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Details Card */}
            <div className="glass-card rounded-2xl p-6 space-y-6">
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white border-b border-slate-200 dark:border-darkborder pb-4">
                Direct Contact
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200/80 dark:border-darkborder hover:border-brand-500/50 transition-colors group"
                >
                  <div className="p-3 rounded-xl bg-brand-500/10 text-brand-500 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500">Email Address</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-brand-500 transition-colors">
                      {personal.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${personal.phone}`}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200/80 dark:border-darkborder hover:border-brand-500/50 transition-colors group"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500">Phone & WhatsApp</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-brand-500 transition-colors">
                      {personal.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200/80 dark:border-darkborder">
                  <div className="p-3 rounded-xl bg-red-500/10 text-red-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500">Primary Location</div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {personal.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Network Icons */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white font-mono">
                Official Profiles
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200/80 dark:border-darkborder hover:border-brand-500/50 hover:-translate-y-0.5 transition-all text-xs font-medium text-slate-700 dark:text-slate-200"
                  >
                    {socialIconMap[social.icon]}
                    <span className="truncate">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 relative">
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Have a role, project, or question? Send a message directly to Challa Uday Kumar.
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-in fade-in duration-300">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white">Message Sent Successfully!</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Thank you for reaching out. I will respond to your email at <strong className="text-brand-500">{personal.email}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200 dark:border-darkborder text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200 dark:border-darkborder text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="SDE Internship / Opportunity Inquiry"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200 dark:border-darkborder text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Uday, I would like to discuss an opportunity..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200 dark:border-darkborder text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-semibold text-sm shadow-md shadow-brand-500/20 hover:shadow-brand-500/30 transition-all duration-200"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
