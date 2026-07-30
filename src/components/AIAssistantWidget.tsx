import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, User, RefreshCw, ChevronDown } from 'lucide-react';
import { profileData } from '../data/profileData';
import { RobotMascot } from './RobotMascot';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const AIAssistantWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialGreeting: Message = {
    id: 'welcome-1',
    sender: 'ai',
    text: "Hii! I'm Uday's AI Assistant 🤖. What would you like to know about Challa Uday Kumar?",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  const [messages, setMessages] = useState<Message[]>([initialGreeting]);

  const quickQuestions = [
    "💼 Work Experience & Internships",
    "🚀 Featured Projects",
    "🏆 Competitive Programming",
    "🎓 Education & College",
    "📞 Contact Details"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Smart Knowledge Engine for Challa Uday Kumar
  const generateAIResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes('experience') || q.includes('intern') || q.includes('oasis') || q.includes('work') || q.includes('ambassador') || q.includes('icpc') || q.includes('geeksforgeeks') || q.includes('gfg')) {
      return "💼 Work Experience & Campus Leadership:\n\n" +
        "1. 🏢 Oasis Infobyte — Full-Stack Web Development Intern (Oct–Nov 2025)\n" +
        "   • Developed full-stack web applications, microservices, and user-facing dashboards using React, Node.js, Express, and MongoDB.\n\n" +
        "2. 🏆 ICPC AsiaWest Amritapuri — Official Campus Ambassador (July 2026 – Present)\n" +
        "   • Promoting competitive programming, mentoring student coders, and organizing regional ICPC contest drives.\n\n" +
        "3. 💚 GeeksforGeeks — Campus Mantri / Campus Ambassador (June 2026 – Present)\n" +
        "   • Leading campus tech community initiatives, conducting DSA workshops, and empowering developer engagement.";
    }

    if (q.includes('project') || q.includes('scout') || q.includes('contentflow') || q.includes('build') || q.includes('repo') || q.includes('github')) {
      return "🚀 Uday's Featured Production Projects:\n\n" +
        "1. 🎯 AI Opportunity Scout\n" +
        "   • Autonomous Job & Internship Discovery Engine\n" +
        "   • Built with Python, FastAPI, OpenAI API, React, and TypeScript.\n" +
        "   • Scans, parses, and matches tech opportunities, hackathons, and SDE internships tailored to developer skill profiles.\n" +
        "   • 🌐 Live Demo: https://ai-opportunity-scout-pi.vercel.app/\n" +
        "   • 🐙 GitHub: https://github.com/challau/AI-Opportunity-Scout\n\n" +
        "2. ⚡ ContentFlow AI\n" +
        "   • AI Content Generation & Workflow Orchestrator\n" +
        "   • Built with React, Next.js, Node.js, Express, MongoDB, and OpenAI API.\n" +
        "   • Intelligent multi-channel content generation workspace supporting prompt expansion and LLM response streaming.\n" +
        "   • 🌐 Live Demo: https://contentflowweb-production.up.railway.app/\n" +
        "   • 🐙 GitHub: https://github.com/challau/ContentFlow-AI";
    }

    if (q.includes('skill') || q.includes('stack') || q.includes('language') || q.includes('cpp') || q.includes('python') || q.includes('react') || q.includes('fastapi') || q.includes('backend') || q.includes('frontend')) {
      return "🛠️ Technical Core Stack:\n\n" +
        "• Languages: C++ (Competitive Programming), Python, JavaScript, TypeScript, Java, SQL\n" +
        "• Frontend: React.js, Next.js, MERN Stack, HTML5, CSS3, Tailwind CSS, Vite\n" +
        "• Backend & Real-Time: FastAPI, Node.js, Express.js, Socket.IO, RESTful Microservices\n" +
        "• AI / ML & Agents: AI Agents, LLM Integrations, PyTorch, OpenAI APIs, Prompt Engineering\n" +
        "• Databases & Cloud: MongoDB, PostgreSQL, MySQL, AWS Solutions Architecture";
    }

    if (q.includes('competitive') || q.includes('cp') || q.includes('leetcode') || q.includes('codeforces') || q.includes('codechef') || q.includes('dsa') || q.includes('c++')) {
      return "🏆 Competitive Programming (C++):\n\n" +
        "Uday is an active competitive programmer specializing strictly in C++!\n\n" +
        "• LeetCode: leetcode.com/u/challaudaykumar/\n" +
        "• Codeforces: codeforces.com/profile/uday_666z\n" +
        "• CodeChef: codechef.com/users/uday_666z\n" +
        "• GeeksforGeeks: geeksforgeeks.org/profile/challaudalp9a";
    }

    if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('dsu') || q.includes('dayananda') || q.includes('degree') || q.includes('year')) {
      return "🎓 Education & Academic Background:\n\n" +
        "• Dayananda Sagar University, Bangalore\n" +
        "  - Bachelor of Technology (B.Tech) in Computer Science & Engineering (CSE Core)\n" +
        "  - 3rd Year Student | August 2024 – May 2028\n\n" +
        "• Sri Chaitanya College of Education\n" +
        "  - Intermediate (MPC: Mathematics, Physics, Chemistry) | May 2022 – April 2024";
    }

    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('linkedin') || q.includes('hire') || q.includes('sde') || q.includes('internship')) {
      return "📞 Connect & Reach Out to Challa Uday Kumar:\n\n" +
        "• ✉️ Email: challlaudaykumar1@gmail.com\n" +
        "• 📞 Phone / WhatsApp: +91 6281211993\n" +
        "• 📍 Location: Greater Bengaluru Area, India\n" +
        "• 💼 LinkedIn: https://www.linkedin.com/in/challa-uday-kumar-33a244330/\n" +
        "• 🐙 GitHub: https://github.com/challau";
    }

    if (q.includes('certification') || q.includes('aws') || q.includes('hackathon')) {
      return "🏅 Certifications & Achievements:\n\n" +
        "• 3x Hackathon Builder (Projects deployed on HuggingFace Spaces & Vercel)\n" +
        "• AWS Solutions Architecture Job Simulation (Amazon Web Services / Forage)\n" +
        "• Time Complexity & Algorithmic Efficiency Certification\n" +
        "• Introduction to Programming Using Python\n" +
        "• SQL to MongoDB Document Modeling (MongoDB University)\n" +
        "• DevQuest 2.0 International Certificate (Frontend, C, C++, DSA, AI)";
    }

    if (q.includes('who') || q.includes('uday') || q.includes('about') || q.includes('hi') || q.includes('hello')) {
      return "👋 Meet Challa Uday Kumar:\n\n" +
        "AI Engineer, Full-Stack Developer, and C++ Competitive Programmer! 3rd-year CSE student @ Dayananda Sagar University & Full-Stack Intern @ Oasis Infobyte. Creator of AI Opportunity Scout & ContentFlow AI. Currently open to SDE internships & hackathon teams for 2026!";
    }

    return "🤖 Uday's AI Assistant:\n\nChalla Uday Kumar is an AI Engineer & Full-Stack Developer proficient in C++ Competitive Programming, Python, React, FastAPI, and Node.js. Ask me about his projects, internships @ Oasis Infobyte, ICPC/GFG ambassador roles, education, or contact details!";
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Simulate AI thinking and typing effect
    setTimeout(() => {
      const responseText = generateAIResponse(query);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 700);
  };

  const handleReset = () => {
    setMessages([initialGreeting]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans">
      
      {/* Floating Chat Window Modal */}
      {isOpen && (
        <div className="mb-4 w-[90vw] sm:w-96 h-[500px] max-h-[80vh] glass-card rounded-2xl border border-slate-200 dark:border-darkborder shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header Bar */}
          <div className="p-4 bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400/30 via-white/20 to-purple-400/30 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-lg">
                  <div className="relative flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-cyan-300 animate-pulse" />
                    <Bot className="w-4 h-4 text-white absolute -bottom-1 -right-1" />
                  </div>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white absolute -bottom-0.5 -right-0.5 animate-ping" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-sm leading-tight">Ask Uday AI</h4>
                <span className="text-[11px] font-mono text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                className="p-1.5 rounded-lg hover:bg-white/20 text-white/80 hover:text-white transition-colors"
                title="Reset Chat"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/20 text-white/80 hover:text-white transition-colors"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50 dark:bg-darkbg/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-lg bg-brand-500/10 text-brand-500 flex items-center justify-center text-xs flex-shrink-0 mt-1 font-bold">
                    🤖
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white rounded-br-none shadow-sm'
                      : 'bg-white dark:bg-darkcard border border-slate-200 dark:border-darkborder text-slate-800 dark:text-slate-200 rounded-bl-none shadow-sm whitespace-pre-line'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className={`block text-[10px] mt-1 font-mono text-right ${msg.sender === 'user' ? 'text-white/70' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-xs flex-shrink-0 mt-1 font-bold">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* AI Typing Indicator */}
            {isTyping && (
              <div className="flex gap-2.5 items-center">
                <div className="w-7 h-7 rounded-lg bg-brand-500/10 text-brand-500 flex items-center justify-center text-xs">
                  🤖
                </div>
                <div className="px-3 py-2 rounded-2xl bg-white dark:bg-darkcard border border-slate-200 dark:border-darkborder text-xs text-slate-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce delay-200" />
                  <span className="text-[11px] font-mono ml-1">AI Thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="p-2.5 bg-white dark:bg-darkcard border-t border-slate-200 dark:border-darkborder overflow-x-auto flex gap-1.5 scrollbar-none">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSendMessage(q)}
                className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-darkbg hover:bg-brand-500/10 hover:text-brand-500 text-[11px] text-slate-600 dark:text-slate-300 font-mono whitespace-nowrap transition-colors border border-slate-200/80 dark:border-darkborder flex-shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white dark:bg-darkcard border-t border-slate-200 dark:border-darkborder flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Uday's skills, projects, experience..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-200 dark:border-darkborder text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 disabled:opacity-50 text-white shadow-md transition-all flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Trigger Widget: Speech Bubble ("Wanna know about Uday?") + 3D Animated Robot Mascot Toy */}
      {!isOpen ? (
        <div className="flex flex-col items-end gap-2 group cursor-pointer">
          
          {/* Speech Bubble Prompt */}
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-2.5 rounded-2xl rounded-br-none bg-slate-900/95 dark:bg-slate-800/95 backdrop-blur-xl border border-slate-700/60 text-white text-xs font-semibold shadow-2xl hover:scale-105 hover:bg-brand-600 transition-all duration-300 flex items-center gap-2 mb-1"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Wanna know about Uday?</span>
          </button>

          {/* 3D Animated Robot Mascot Toy */}
          <button
            onClick={() => setIsOpen(true)}
            className="relative focus:outline-none transition-transform duration-300 group-hover:scale-110 active:scale-95 pr-2"
            aria-label="Toggle Uday AI Assistant"
          >
            <RobotMascot className="w-18 h-22 sm:w-22 sm:h-26" />
          </button>

        </div>
      ) : (
        <button
          onClick={() => setIsOpen(false)}
          className="p-3 rounded-full bg-slate-900 text-white border border-slate-700 shadow-2xl hover:scale-110 transition-transform"
        >
          <X className="w-6 h-6" />
        </button>
      )}

    </div>
  );
};
