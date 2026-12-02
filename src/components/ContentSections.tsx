import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import TerminalWidget from './TerminalWidget';

interface ContentSectionsProps {
  onOpenModal: (topic: string) => void;
}

function GitHubButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full border border-white/25 text-white/85 font-medium hover:bg-white hover:text-black transition-colors"
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
      <span>GitHub</span>
    </a>
  );
}

export default function ContentSections({ onOpenModal }: ContentSectionsProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('Shanwarekush@gmail.com').catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('+91-7058051975').catch(() => {});
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleInlineContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "79e2b239-52e0-4b19-9c50-d9f19f1711ae",
          email: contactEmail,
          message: contactMessage,
        })
      });

      if (response.ok) {
        setContactSubmitted(true);
        setTimeout(() => {
          setContactSubmitted(false);
          setContactEmail('');
          setContactMessage('');
        }, 4000);
      } else {
        alert("Something went wrong submitting the form. Please try again.");
      }
    } catch (error) {
      alert("Something went wrong submitting the form. Please check your connection.");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      window.history.pushState(null, '', window.location.pathname);
    } catch {}
  };

  return (
    <div className="relative z-10 w-full text-white">
      {/* Subtle backdrop overlay so content remains readable over background video */}
      <div className="w-full bg-gradient-to-b from-transparent via-black/85 to-black pt-24 pb-16">
        
        {/* ================= FEATURED PROJECTS SECTION ================= */}
        <motion.section
          id="projects"
          className="max-w-6xl mx-auto px-6 sm:px-8 py-20 scroll-mt-24 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Also support #works alias */}
          <span id="works" className="scroll-mt-24 block" aria-hidden="true" />

          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/50 mb-2 font-mono">
                Engineering Projects // 01
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
                Featured Works &amp; Systems
              </h2>
            </div>
            <p className="text-white/60 max-w-md text-base sm:text-lg">
              Accessibility engines, data analysis pipelines, and algorithmic prototypes engineered by Kushkumar Shanware.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            
            {/* Project 1: FGA */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 flex flex-col justify-between hover:border-white/40 transition-colors duration-300 group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>FINAL YEAR CAPSTONE // PUBLISHED</span>
                  <span className="text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20">IJRPR PAPER</span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-white transition-colors">
                  FGA: Face Gesture Assistance
                </h3>
                <div className="text-xs font-mono text-white/50 mb-3">
                  Offline Multimodal Desktop Control System &bull; Python &amp; PySide6
                </div>
                <p className="text-sm text-white/65 leading-relaxed mb-4">
                  Fully offline, hands-free desktop control system enabling touchless computing through facial gestures and voice commands. Combines OpenCV and 468-landmark MediaPipe tracking (nose-bridge cursor control &amp; mouth-open clicking) with WebRTC noise suppression, Silero VAD, and local Sherpa-ONNX/Whisper ASR—arbitrated by a Multimodal Intent Manager with adaptive calibration and PySide6 GUI safety dialogs.
                </p>
                <div className="mb-5 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/75 leading-relaxed">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white/45 block mb-1">
                    Published Paper
                  </span>
                  &ldquo;FGA: Face Gesture Assistance&rdquo;, IJRPR Vol 7 Issue 10, Oct 2026, pp. 7954&ndash;7960 &bull;{' '}
                  <a
                    href="https://doi.org/10.55248/gengpi.07.1026.34047"
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-emerald-300 hover:text-emerald-200 transition-colors font-mono"
                  >
                    DOI: 10.55248/gengpi.07.1026.34047
                  </a>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-white/60 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Python</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">MediaPipe</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">OpenCV</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">PySide6</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Silero VAD</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Sherpa-ONNX</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">PyAutoGUI</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">On-device AI</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-white/50">OFFLINE FACE + VOICE CONTROL</span>
                <div className="flex items-center gap-2 ml-auto">
                  <GitHubButton href="https://github.com/maj-afe/Group-7-s-Projects-Repository" />
                  <button
                    type="button"
                    onClick={() => onOpenModal('Project: FGA (Face Gesture Assistance)')}
                    className="action-pill text-xs px-4 py-1.5 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 2: ResumeCheck Pro */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 flex flex-col justify-between hover:border-white/40 transition-colors duration-300 group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>PYTHON &amp; DATA PARSING BETA</span>
                  <span>AI / ATS OPTIMIZATION</span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-white transition-colors">
                  ResumeCheck Pro
                </h3>
                <div className="text-xs font-mono text-white/50 mb-3">
                  Automated ATS Scoring &amp; Skill Gap Analysis
                </div>
                <p className="text-sm text-white/65 leading-relaxed mb-6">
                  Core data analysis pipeline built with Python, PyMuPDF, and Streamlit extracting unstructured text from PDF documents securely without retaining user data. Features a custom ATS scoring algorithm paired with Google Gemini AI to automate job-specific skill gap detection with high processing accuracy.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-white/60 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Python</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Google Gemini AI</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Streamlit</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">PyMuPDF</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Prompt Engineering</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-white/50">ZERO STORAGE &bull; HIGH ACCURACY</span>
                <div className="flex items-center gap-2 ml-auto">
                  <GitHubButton href="https://github.com/Kushanware/Resume-Analyzer-" />
                  <button
                    type="button"
                    onClick={() => onOpenModal('Project: ResumeCheck Pro')}
                    className="action-pill text-xs px-4 py-1.5 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 3: Shardeum PayFi Hub */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 flex flex-col justify-between hover:border-white/40 transition-colors duration-300 group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>HACKATHON RUNNER-UP</span>
                  <span className="text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20">2ND PLACE WINNER</span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-white transition-colors">
                  Shardeum PayFi Hub
                </h3>
                <div className="text-xs font-mono text-white/50 mb-3">
                  Web3 Programmable Payment Platform
                </div>
                <p className="text-sm text-white/65 leading-relaxed mb-6">
                  Architected the core programmatic transaction rules and payment verification pipelines for &apos;Shardeum PayFi Hub&apos; during the Shardeum Mini Hackathon. Earning the runner-up prize among competing engineering teams for resilient decentralization mechanics.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-white/60 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Web3 / PayFi</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Smart Contracts</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">JavaScript</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Transaction Pipelines</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-white/50">SHARDEUM MINI HACKATHON</span>
                <div className="flex items-center gap-2 ml-auto">
                  <GitHubButton href="https://github.com/Kushanware/dapp" />
                  <button
                    type="button"
                    onClick={() => onOpenModal('Project: Shardeum PayFi Hub')}
                    className="action-pill text-xs px-4 py-1.5 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 4: Smart Energy Theft Detection */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 flex flex-col justify-between hover:border-white/40 transition-colors duration-300 group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>GDG NAGPUR HACKATHON</span>
                  <span>SMART GRID ANALYTICS</span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-white transition-colors">
                  Smart Energy Theft &amp; Loss Detection
                </h3>
                <div className="text-xs font-mono text-white/50 mb-3">
                  Grid Data Anomaly Identification Pipeline
                </div>
                <p className="text-sm text-white/65 leading-relaxed mb-6">
                  Engineered data anomaly detection models and statistical loss-tracking pipelines within smart electrical grid simulations during the Google Developer Groups (GDG) Nagpur Virtual Hackathon to pinpoint unauthorized energy diversion.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-white/60 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Python</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Anomaly Detection</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Data Analytics</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Smart Grids</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-white/50">GDG NAGPUR COLLABORATION</span>
                <div className="flex items-center gap-2 ml-auto">
                  <GitHubButton href="https://github.com/Kushanware/smart-grid" />
                  <button
                    type="button"
                    onClick={() => onOpenModal('Project: Smart Energy Theft Detection')}
                    className="action-pill text-xs px-4 py-1.5 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 5: CodeBuddy */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 flex flex-col justify-between hover:border-white/40 transition-colors duration-300 group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>FULL-STACK PLATFORM</span>
                  <span>DEVELOPER COLLABORATION</span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-white transition-colors">
                  CodeBuddy
                </h3>
                <div className="text-xs font-mono text-white/50 mb-3">
                  Project Collaboration &amp; Community Hub
                </div>
                <p className="text-sm text-white/65 leading-relaxed mb-6">
                  Full-stack collaboration platform enabling developers and students to create, join, and manage software projects, share updates on an interactive developer feed, and participate in events with Google authentication.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-white/60 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">React</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">TypeScript</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Node.js</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">PostgreSQL</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Vercel</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-white/50">FULL-STACK COMMUNITY</span>
                <div className="flex items-center gap-2 ml-auto">
                  <GitHubButton href="https://github.com/Kushanware/CodeBuddy" />
                  <button
                    type="button"
                    onClick={() => onOpenModal('Project: CodeBuddy')}
                    className="action-pill text-xs px-4 py-1.5 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 6: VocaMate */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 flex flex-col justify-between hover:border-white/40 transition-colors duration-300 group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>CONVERSATIONAL VOICE AI</span>
                  <span>MURF AI HACKATHON</span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-white transition-colors">
                  VocaMate
                </h3>
                <div className="text-xs font-mono text-white/50 mb-3">
                  Full-Stack AI Voice Assistant
                </div>
                <p className="text-sm text-white/65 leading-relaxed mb-6">
                  Full-stack conversational AI voice assistant built with React and Node.js. Combines Web Speech API voice input, natural text-to-speech via Murf AI, and multi-provider LLM orchestration (Gemini &amp; OpenAI) with multi-language support.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-white/60 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">React</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Node.js / Express</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Web Speech API</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Murf AI</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Gemini API</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-white/50">VOICE AI ORCHESTRATION</span>
                <div className="flex items-center gap-2 ml-auto">
                  <GitHubButton href="https://github.com/Kushanware/Vocamate-Voice_Assistant" />
                  <button
                    type="button"
                    onClick={() => onOpenModal('Project: VocaMate')}
                    className="action-pill text-xs px-4 py-1.5 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 7: SmartRead AI */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 flex flex-col justify-between hover:border-white/40 transition-colors duration-300 group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>CHROME EXTENSION // MV3</span>
                  <span>ON-DEVICE NLP</span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-white transition-colors">
                  SmartRead AI
                </h3>
                <div className="text-xs font-mono text-white/50 mb-3">
                  Browser-Native Reading &amp; Summarization Assistant
                </div>
                <p className="text-sm text-white/65 leading-relaxed mb-6">
                  Privacy-friendly Chrome extension that summarizes, translates, proofreads, and reads webpages aloud directly inside the browser using Chrome&apos;s built-in Summarizer, Translator, and Language Detector APIs with local Markdown export.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-white/60 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">JavaScript</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Chrome Extension MV3</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Chrome Built-in AI</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">On-device AI</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-white/50">BROWSER-NATIVE AI</span>
                <div className="flex items-center gap-2 ml-auto">
                  <GitHubButton href="https://github.com/Kushanware/smartread-ai" />
                  <button
                    type="button"
                    onClick={() => onOpenModal('Project: SmartRead AI')}
                    className="action-pill text-xs px-4 py-1.5 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 8: Bookshop Management System */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 flex flex-col justify-between hover:border-white/40 transition-colors duration-300 group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-3">
                  <span>SYSTEMS PROGRAMMING</span>
                  <span>C++ &amp; OOP</span>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2 group-hover:text-white transition-colors">
                  Bookshop Management System
                </h3>
                <div className="text-xs font-mono text-white/50 mb-3">
                  C++ &amp; Object-Oriented Storage Engine
                </div>
                <p className="text-sm text-white/65 leading-relaxed mb-6">
                  Foundational console-based library and inventory management architecture engineered in C++. Implemented custom class structures, encapsulated state management, dynamic book catalog search, and CRUD file storage operations modeling core computer science invariants.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-white/60 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">C++</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">Data Structures (DSA)</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">OOP</span>
                  <span className="px-3 py-1 rounded-full border border-white/15 bg-white/5">CRUD Logic</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-white/50">ALGORITHMIC PERSISTENCE</span>
                <div className="flex items-center gap-2 ml-auto">
                  <GitHubButton href="https://github.com/Kushanware/Bookshop-Management-System" />
                  <button
                    type="button"
                    onClick={() => onOpenModal('Project: C++ Bookshop Management System')}
                    className="action-pill text-xs px-4 py-1.5 rounded-full bg-white text-black font-medium hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    View Architecture
                  </button>
                </div>
              </div>
            </div>

          </div>
        </motion.section>

        {/* ================= ABOUT & EDUCATION SECTION ================= */}
        <motion.section
          id="about"
          className="max-w-6xl mx-auto px-6 sm:px-8 py-20 scroll-mt-24 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/50 mb-2 font-mono">
                Academic Profile &amp; Bio // 02
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
                About Kushkumar
              </h2>
            </div>
            <p className="text-white/60 max-w-md text-base sm:text-lg">
              Information Technology engineer at Priyadarshini College of Engineering, passionate about backend logic and multimodal AI.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-6">
            
            {/* Bio summary (Terminal Widget) */}
            <TerminalWidget />

            {/* Education details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-white/40 tracking-wider">EDUCATION // DEGREE</span>
                  <div className="mt-4">
                    <h4 className="text-lg font-medium text-white">
                      Priyadarshini College of Engineering, Nagpur
                    </h4>
                    <p className="text-sm text-white/70 mt-1">
                      Bachelor of Technology in Information Technology
                    </p>
                    <div className="flex items-center gap-3 mt-3 text-xs font-mono">
                      <span className="px-2.5 py-1 rounded-full bg-white/10 text-white font-medium border border-white/15">
                        Aug 2023 &ndash; Jun 2027
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-950/50 text-emerald-300 font-semibold border border-emerald-500/20">
                        CGPA: 7.58 / 10
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <span className="text-xs font-mono text-white/40 block mb-2">RELEVANT COURSEWORK</span>
                  <div className="flex flex-wrap gap-2 text-xs text-white/70">
                    <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">Data Structures &amp; Algorithms</span>
                    <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">Object-Oriented Programming (OOP)</span>
                    <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">Database Management Systems (DBMS)</span>
                    <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">Operating Systems</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Internship Experience */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6">
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-white/40 tracking-wider">EXPERIENCE // INTERNSHIP</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/15">
                  Feb&ndash;Apr 2026
                </span>
              </div>
              <h4 className="text-base font-medium text-white mt-2">
                Project Intern &mdash; Software Testing &amp; Designing
              </h4>
              <p className="text-xs font-mono text-white/50 mt-0.5">
                IT-NetworkZ, Nagpur
              </p>
              <p className="text-xs text-white/60 mt-2 leading-relaxed">
                Performed manual testing on a live website to identify functional, UI, and usability defects, documented Excel-based test cases and test reports, and designed certificate and card templates in Canva for the platform&apos;s data-generation workflow.
              </p>
            </div>

            {/* Volunteering */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6">
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-white/40 tracking-wider">VOLUNTEERING // TECHFEST</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/15">
                  2025
                </span>
              </div>
              <h4 className="text-base font-medium text-white mt-2">
                Volunteer &mdash; IIT Bombay Techfest (Nagpur Zonal)
              </h4>
              <p className="text-xs font-mono text-white/50 mt-0.5">
                Priyadarshini College of Engineering, Nagpur
              </p>
              <p className="text-xs text-white/60 mt-2 leading-relaxed">
                Coordinated event operations and managed a technical quiz competition for 150 students during the IIT Bombay Techfest Nagpur Zonal hosted at PCE Nagpur.
              </p>
            </div>

            {/* Open Source Contribution Badge */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6">
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-white/40 tracking-wider">OPEN SOURCE</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/15">
                  2025
                </span>
              </div>
              <h4 className="text-base font-medium text-white mt-2">
                GirlScript Summer of Code (GSSoC &apos;25)
              </h4>
              <p className="text-xs font-mono text-white/50 mt-0.5">
                Open-Source Contributor
              </p>
              <p className="text-xs text-white/60 mt-2 leading-relaxed">
                Actively contributed code optimizations and bug fixes to open-source algorithmic repositories and AI integration tools.
              </p>
            </div>
          </div>
        </motion.section>

        {/* ================= TECHNICAL SKILLS SECTION ================= */}
        <motion.section
          id="skills"
          className="max-w-6xl mx-auto px-6 sm:px-8 py-20 scroll-mt-24 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Also support #stack alias */}
          <span id="stack" className="scroll-mt-24 block" aria-hidden="true" />

          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/50 mb-2 font-mono">
                Technical Skills // 03
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
                Core Stack &amp; Technologies
              </h2>
            </div>
            <p className="text-white/60 max-w-md text-base sm:text-lg">
              Languages, computer science fundamentals, AI models, and browser technologies from Kushkumar&apos;s toolkit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            
            {/* Category 1: Languages */}
            <div className="lg:col-span-2 bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:border-white/40 transition-colors">
              <span className="text-xs font-mono text-white/40">01 // LANGUAGES</span>
              <h3 className="text-lg font-medium text-white mt-2 mb-4">Programming</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">C++</span>
                  <span className="text-xs font-mono text-white/40">Systems &amp; OOP</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Python</span>
                  <span className="text-xs font-mono text-white/40">Data &amp; AI</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-medium text-white">JavaScript / TS</span>
                  <span className="text-xs font-mono text-white/40">Extensions</span>
                </li>
              </ul>
            </div>

            {/* Category 2: Core Computer Science */}
            <div className="lg:col-span-2 bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:border-white/40 transition-colors">
              <span className="text-xs font-mono text-white/40">02 // COMPUTER SCIENCE</span>
              <h3 className="text-lg font-medium text-white mt-2 mb-4">Core Fundamentals</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Data Structures (DSA)</span>
                  <span className="text-xs font-mono text-white/40">Algorithms</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">OOP Principles</span>
                  <span className="text-xs font-mono text-white/40">Encapsulation</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">DBMS &amp; SQL</span>
                  <span className="text-xs font-mono text-white/40">Relational</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-medium text-white">Operating Systems</span>
                  <span className="text-xs font-mono text-white/40">Processes</span>
                </li>
              </ul>
            </div>

            {/* Category 3: AI & Automation */}
            <div className="lg:col-span-2 bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:border-white/40 transition-colors">
              <span className="text-xs font-mono text-white/40">03 // AI &amp; AUTOMATION</span>
              <h3 className="text-lg font-medium text-white mt-2 mb-4">Intelligent Systems</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Google Gemini API</span>
                  <span className="text-xs font-mono text-white/40">Multimodal</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">On-device AI</span>
                  <span className="text-xs font-mono text-white/40">Local Inference</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Claude &amp; Copilot</span>
                  <span className="text-xs font-mono text-white/40">LLMs</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-medium text-white">n8n &amp; Prompt Eng.</span>
                  <span className="text-xs font-mono text-white/40">Workflows</span>
                </li>
              </ul>
            </div>

            {/* Category 4: Tools & Vision */}
            <div className="lg:col-span-3 bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:border-white/40 transition-colors">
              <span className="text-xs font-mono text-white/40">04 // TOOLS &amp; VISION</span>
              <h3 className="text-lg font-medium text-white mt-2 mb-4">Vision &amp; Web APIs</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">MediaPipe &amp; FaceMesh</span>
                  <span className="text-xs font-mono text-white/40">Landmarks</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Human.js</span>
                  <span className="text-xs font-mono text-white/40">Kinematics</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Web Speech API</span>
                  <span className="text-xs font-mono text-white/40">Voice Events</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-medium text-white">Git / Streamlit</span>
                  <span className="text-xs font-mono text-white/40">Pipelines</span>
                </li>
              </ul>
            </div>

            {/* Category 5: DevOps */}
            <div className="sm:col-span-2 lg:col-span-3 bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:border-white/40 transition-colors">
              <span className="text-xs font-mono text-white/40">05 // DEVOPS &amp; INFRA</span>
              <h3 className="text-lg font-medium text-white mt-2 mb-4">DevOps</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Linux</span>
                  <span className="text-xs font-mono text-white/40">OS &amp; CLI</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Git / GitHub</span>
                  <span className="text-xs font-mono text-white/40">Version Control</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">Docker</span>
                  <span className="text-xs font-mono text-amber-300/80">Learning</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-medium text-white">CI/CD</span>
                  <span className="text-xs font-mono text-amber-300/80">Learning</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-medium text-white">Bash</span>
                  <span className="text-xs font-mono text-white/40">Scripting</span>
                </li>
              </ul>
            </div>

          </div>
        </motion.section>

        {/* ================= HACKATHONS & ACHIEVEMENTS SECTION ================= */}
        <motion.section
          id="achievements"
          className="max-w-6xl mx-auto px-6 sm:px-8 py-20 scroll-mt-24 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Also support #philosophy alias */}
          <span id="philosophy" className="scroll-mt-24 block" aria-hidden="true" />

          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/50 mb-2 font-mono">
                Recognition // 04
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
                Hackathons &amp; Achievements
              </h2>
            </div>
            <p className="text-white/60 max-w-md text-base sm:text-lg">
              Competitive hackathons, open-source milestones, and algorithmic contributions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Achievement 1: Published Paper */}
            <div className="bg-emerald-950/15 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-7 hover:border-emerald-400/55 transition-colors">
              <div className="flex items-center justify-between text-xs font-mono mb-3">
                <span className="text-emerald-300/75">PUBLISHED RESEARCH</span>
                <span className="text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20">
                  PUBLISHED &bull; IJRPR
                </span>
              </div>
              <h3 className="text-xl font-medium text-white mt-1 mb-2">
                Published Paper &bull; FGA: Face Gesture Assistance
              </h3>
              <p className="text-sm text-white/65 leading-relaxed mb-3">
                Published in the International Journal of Research Publication and Reviews (IJRPR), Vol 7 Issue 10, Oct 2026, pp. 7954&ndash;7960.
              </p>
              <a
                href="https://doi.org/10.55248/gengpi.07.1026.34047"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 underline hover:text-emerald-200 transition-colors"
              >
                DOI: 10.55248/gengpi.07.1026.34047 &rarr;
              </a>
            </div>

            {/* Achievement 2 */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 hover:border-white/40 transition-colors">
              <div className="flex items-center justify-between text-xs font-mono mb-3">
                <span className="text-white/40">WEB3 COMPETITION</span>
                <span className="text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20">
                  RUNNER-UP
                </span>
              </div>
              <h3 className="text-xl font-medium text-white mt-1 mb-2">
                2nd Place Winner &bull; Shardeum Mini Hackathon
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">
                Designed the core programmatic rules, security logic, and transaction flows for &apos;Shardeum PayFi Hub&apos;, earning the 2nd place runner-up prize out of multiple competing developer teams.
              </p>
            </div>

            {/* Achievement 2 */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 hover:border-white/40 transition-colors">
              <div className="flex items-center justify-between text-xs font-mono mb-3">
                <span className="text-white/40">GOOGLE DEVELOPER GROUPS</span>
                <span className="text-white/70 font-semibold px-2 py-0.5 rounded bg-white/10">
                  PARTICIPANT
                </span>
              </div>
              <h3 className="text-xl font-medium text-white mt-1 mb-2">
                GDG Nagpur Virtual Hackathon
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">
                Collaborated with team engineers to build a &apos;Smart Energy Theft &amp; Loss Detection&apos; system, focusing on data anomaly identification logic and power loss analytics in smart grid infrastructures.
              </p>
            </div>

            {/* Achievement 3 */}
            <div className="bg-[#121212]/80 backdrop-blur-sm border border-white/15 rounded-2xl p-7 hover:border-white/40 transition-colors">
              <div className="flex items-center justify-between text-xs font-mono mb-3">
                <span className="text-white/40">GLOBAL OPEN SOURCE</span>
                <span className="text-white/70 font-semibold px-2 py-0.5 rounded bg-white/10">
                  CONTRIBUTOR
                </span>
              </div>
              <h3 className="text-xl font-medium text-white mt-1 mb-2">
                GirlScript Summer of Code (GSSoC &apos;25)
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">
                Actively contributed code optimizations, test case enhancements, and bug fixes to open-source algorithmic libraries and multimodal AI integration repositories.
              </p>
            </div>

          </div>
        </motion.section>

        {/* ================= CONTACT SECTION ================= */}
        <motion.section
          id="contact"
          className="max-w-6xl mx-auto px-6 sm:px-8 py-20 scroll-mt-24 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-white/50 mb-2 font-mono">
                  Dispatch // 05
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
                  Get in touch
                </h2>
                <p className="text-white/60 text-base sm:text-lg mt-3 leading-relaxed">
                  Seeking a 6-month full-time DevOps internship, Dec 2026&ndash;May 2027. Reach out directly to Kushkumar Shanware for internship opportunities or technical collaboration.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {/* Email button */}
                <div>
                  <div className="text-xs font-mono text-white/40 mb-1">DIRECT INBOX</div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="outline-pill inline-flex items-center gap-3 text-white border border-white/30 rounded-full px-5 py-2 text-sm font-medium hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <span>Shanwarekush@gmail.com</span>
                    <span className="text-xs font-bold">
                      {copiedEmail ? '✓ Copied' : 'Copy'}
                    </span>
                  </button>
                </div>

                {/* Phone button */}
                <div>
                  <div className="text-xs font-mono text-white/40 mb-1">PHONE NUMBER</div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="outline-pill inline-flex items-center gap-3 text-white border border-white/30 rounded-full px-5 py-2 text-sm font-medium hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <span>+91-7058051975</span>
                    <span className="text-xs font-bold">
                      {copiedPhone ? '✓ Copied' : 'Copy'}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 text-xs text-white/60">
                  <div>
                    <div className="text-white font-medium mb-1">COORDINATES</div>
                    <p>Nagpur, Maharashtra<br />India</p>
                  </div>
                  <div>
                    <div className="text-white font-medium mb-1">PROFILES</div>
                    <p>
                      <a href="https://github.com/Kushanware" target="_blank" rel="noreferrer" className="underline hover:text-white">GitHub</a> &bull;{' '}
                      <a href="https://linkedin.com/in/kushshanware" target="_blank" rel="noreferrer" className="underline hover:text-white">LinkedIn</a><br />
                      <span className="text-white/40">Portfolio Verified</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Transmission Form */}
            <div className="lg:col-span-7 bg-[#121212]/80 backdrop-blur-md border border-white/20 rounded-2xl p-7 sm:p-9 shadow-2xl">
              <h3 className="text-xl font-medium mb-1">Transmit Message to Kushkumar</h3>
              <p className="text-xs text-white/50 mb-6">Direct dispatch routed to Shanwarekush@gmail.com.</p>

              {contactSubmitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center mx-auto text-xl mb-2">
                    &#10003;
                  </div>
                  <p className="text-lg font-medium">Transmission Confirmed</p>
                  <p className="text-sm text-white/60 max-w-sm mx-auto">
                    Your message has reached Kushkumar Shanware. Expect a direct reply within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInlineContactSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                      Your Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-brief" className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                      Message / Project Inquiry
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Inquiry regarding the 6-month DevOps internship (Dec 2026–May 2027), engineering roles, or technical collaboration..."
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/60 transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-white/40">
                      Direct channel &bull; Shanwarekush@gmail.com
                    </span>
                    <button
                      type="submit"
                      className="action-pill w-full sm:w-auto inline-flex items-center justify-center bg-white text-black font-medium text-sm px-7 py-2.5 rounded-full hover:bg-black hover:text-white transition-colors cursor-pointer border border-transparent hover:border-white/30"
                    >
                      Send Transmission
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </motion.section>

        {/* ================= FOOTER ================= */}
        <footer className="max-w-6xl mx-auto px-6 sm:px-8 pt-16 pb-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/40 font-mono">
          <div className="flex items-center gap-3 text-white/70">
            <span className="text-sm font-medium">Kushkumar Shanware</span>
            <span>&lowast;</span>
            <span>B.Tech IT &bull; Priyadarshini College of Engineering &bull; &copy; {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-6">
            <span>NAGPUR, IN</span>
            <span>IST (UTC+5:30)</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>Back to top</span>
            <span>&uarr;</span>
          </button>
        </footer>

      </div>
    </div>
  );
}
