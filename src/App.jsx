import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import {
  Shield,
  Cpu,
  FlaskConical,
  Briefcase,
  Home,
  BookOpen,
  Zap,
  Globe,
  Terminal,
  ArrowRight,
  Command,
  GraduationCap,
  Database,
  ExternalLink,
  Layers,
  FileText,
  Server,
  Leaf,
  Building2,
  PenTool,
  ArrowLeft,
  Microscope,
  Box,
  Activity,
  ChevronRight,
  Monitor,
  Search,
  BookMarked,
  CheckCircle2,
  LayoutGrid
} from 'lucide-react';

// Advanced Motion Wrapper 
const MotionWrapper = ({ children, delay = 0, type = "fade-up" }) => (
  <div
    className={`animate-in ${type} fill-mode-both`}
    style={{ animationDelay: `${delay}ms`, animationDuration: '800ms' }}
  >
    {children}
  </div>
);

const TelemetryStream = () => {
  const [logs, setLogs] = useState([]);
  const logPool = [
    'KN-01: ARCH_LTS_V6.6 ACTIVE',
    'NET: SOVEREIGN NODE ESTABLISHED',
    'IO: TELEMETRY BUFFER 100%',
    'PROC: NEURAL FILTER CALIBRATED',
    'SEC: KERNEL HARDENING VERIFIED',
    'DATA: ZFS RAID-10 STATUS: OPTIMAL',
    'MEM: 128GB DDR5 ALLOCATED',
    'SYS: UPTIME 99.998% PERIODIC'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-4), `[${new Date().toLocaleTimeString()}] ${logPool[Math.floor(Math.random() * logPool.length)]}`]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-8 overflow-hidden whitespace-nowrap py-2 px-10 border-t border-white/5 bg-black/20 backdrop-blur-md">
      {logs.map((log, i) => (
        <span key={i} className="text-[10px] font-mono text-[#38BDF8] opacity-60 animate-in fade-in slide-in-from-right-10">
          {log}
        </span>
      ))}
      <div className="ml-auto flex items-center gap-4">
        <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">Protocol: RESEARCH_LEDGER_V4</span>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
      </div>
    </div>
  );
};

const PulsingSchematic = ({ steps }) => (
  <div className="relative py-12 px-6 bg-black/20 rounded-3xl border border-white/5 overflow-hidden group">
    <div className="flex items-center justify-between gap-4 relative z-10">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#818CF8] flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.3)] animate-pulse">
              <span className="text-white text-[10px] font-bold">{i + 1}</span>
            </div>
            <span className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-tighter whitespace-nowrap">
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className="flex-1 h-px bg-gradient-to-r from-[#38BDF8]/40 to-transparent relative overflow-hidden">
              <div className="absolute inset-0 bg-[#38BDF8] animate-shimmer translate-x-[-100%]"
                style={{ animationDuration: '2s' }} />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  </div>
);
/**
 * Technical Component: Browser-safe Mermaid implementation
 */
const Mermaid = ({ chart }) => {
  const ref = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (window.mermaid) {
      setIsLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10.6.1/dist/mermaid.min.js';
    script.async = true;
    script.onload = () => {
      window.mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        themeVariables: {
          primaryColor: '#00D4FF',
          primaryTextColor: '#fff',
          primaryBorderColor: '#020024',
          lineColor: '#cbd5e1',
          secondaryColor: '#f8fafc',
          tertiaryColor: '#ffffff',
          fontFamily: 'JetBrains Mono'
        }
      });
      setIsLoaded(true);
    };
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    if (isLoaded && ref.current && window.mermaid) {
      ref.current.removeAttribute('data-processed');
      try {
        window.mermaid.run({
          nodes: [ref.current]
        });
      } catch (err) {
        console.error("Mermaid render error:", err);
      }
    }
  }, [isLoaded, chart]);

  return (
    <div className="bg-slate-50/50 p-8 rounded-2xl border border-slate-100 flex justify-center overflow-x-auto min-h-[120px] items-center">
      {!isLoaded ? (
        <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px] uppercase tracking-[0.2em]">
          <div className="w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          Booting Logic Engine...
        </div>
      ) : (
        <div className="mermaid w-full text-center" ref={ref}>{chart}</div>
      )}
    </div>
  );
};

const LabReport = ({ id, title, status, abstract, tags, logic, logs }) => (
  <section id={`exp-${id}`} className="mb-32 scroll-mt-24 last:mb-0">
    {/* Header: [Exp ID] Title | Status: Active/Validated */}
    <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-8 pb-4 border-b border-slate-100 gap-4 text-slate-900">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-2xl text-cyan-500 font-bold">[{id}]</span>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#020024]">{title}</h2>
      </div>
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em]">
        <span className="text-slate-400 font-mono">Status:</span>
        <span className={status === 'Validated' ? 'text-emerald-500' : 'text-cyan-500'}>
          {status}
        </span>
      </div>
    </div>

    {/* Executive Abstract: 2–3 sentences on the 'Why' */}
    <div className="mb-10">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300 mb-3">Executive Abstract</h3>
      <p className="text-xl text-slate-600 leading-relaxed font-light">
        {abstract}
      </p>
    </div>

    {/* The Technical Stack: Row of minimalist frosted-glass 'Pills' */}
    <div className="mb-10">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300 mb-4">Technical Stack</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-4 py-1.5 bg-white/40 backdrop-blur-md border border-slate-200/50 rounded-lg text-[11px] font-mono text-slate-600 shadow-sm"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>

    {/* The Logic: Mermaid Diagram */}
    <div className="mb-10">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300 mb-4">Architecture Logic</h3>
      <Mermaid chart={logic} />
    </div>

    {/* System Logs (Footer) */}
    <div className="bg-[#020024] rounded-xl p-6 text-white overflow-hidden shadow-xl">
      <div className="flex items-center gap-2 mb-4 opacity-50">
        <Terminal size={12} className="text-cyan-400" />
        <span className="text-[9px] font-mono uppercase tracking-widest">System_Logs_Sync</span>
      </div>
      <div className="space-y-1.5">
        {logs.map((log, i) => (
          <div key={i} className="font-mono text-[10px] flex gap-3 leading-relaxed">
            <span className="text-cyan-400 shrink-0">[{log.time.split(' ')[1]}]</span>
            <span className="text-slate-300">{log.msg}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PhygitalExperiments = ({ onBack }) => {
  const [activeExp, setActiveExp] = useState('01');

  const experiments = [
    {
      id: '01',
      title: 'Bio-Digital Farm',
      status: 'Validated',
      abstract: 'Implementing autonomous mycelium growth monitoring through high-fidelity visual feedback loops and neural substrate integration. This explores the transition from static architecture to living, responsive ecosystems.',
      tags: ['ArchLinux', 'MQTT', 'TensorFlow', 'OpenCV', 'MyceliumNet'],
      logic: `graph LR
        A[Sensor Array] --> B{Edge Node}
        B -->|Analysis| C[Growth Prediction]
        C --> D[Substrate Adjustment]
        D --> A`,
      logs: [
        { time: '2026-02-04 12:00:15', msg: 'System initialization: Bootstrapping MyceliumNet cluster.' },
        { time: '2026-02-04 18:00:00', msg: 'Daily cycle complete. Validating Carbon Ledger growth metrics...' },
      ]
    },
    {
      id: '02',
      title: 'Generative Construction',
      status: 'Active',
      abstract: 'Robotic assembly workflows leveraging real-time spatial mapping and generative design algorithms. This research aims to reduce material waste in complex non-linear geometry fabrication.',
      tags: ['KUKA-prc', 'LiDAR', 'Proxmox', 'Grasshopper', 'SpatialAware'],
      logic: `graph TD
        A[Design Spec] --> B[Path Planning]
        B --> C[Real-time Feedback]
        C --> D{Tolerance Check}
        D -->|Pass| E[Final Assembly]
        D -->|Fail| B`,
      logs: [
        { time: '2026-02-04 09:12:44', msg: 'LiDAR sweep active. Environment mesh synchronized.' },
        { time: '2026-02-04 11:45:10', msg: 'KUKA active: path optimization for Beam-A12.' },
      ]
    },
    {
      id: '03',
      title: 'Infrastructure Lab',
      status: 'Validated',
      abstract: 'Developing decentralized energy routing protocols managed by localized Carbon Ledgers. We are exploring peer-to-peer power sharing between autonomous urban nodes using blockchain auditing.',
      tags: ['Solidity', 'Zigbee', 'PostgreSQL', 'SmartGrid', 'Node.js'],
      logic: `graph LR
        A[Energy Node 1] <--> B[Ledger Gateway]
        C[Energy Node 2] <--> B
        B --> D[Central Carbon Audit]`,
      logs: [
        { time: '2026-02-01 15:20:11', msg: 'Load balance verified across 48 residential nodes.' },
        { time: '2026-02-04 19:45:30', msg: 'Weekly carbon audit: 12% increase in efficiency.' },
      ]
    },
    {
      id: '04',
      title: 'PhD Vault',
      status: 'Active',
      abstract: 'An ontological archive investigating post-scarcity architectural logic and the digitization of physical heritage. It utilizes advanced photogrammetry to map physical constraints into latent space.',
      tags: ['Zotero-API', 'ElasticSearch', 'PyTorch', 'Unity', 'ArchivalLogic'],
      logic: `graph TD
        A[Textual Source] --> B[NLP Entity Extraction]
        C[Physical Artifact] --> D[3D Digitization]
        B --> E[Vault Index]
        D --> E`,
      logs: [
        { time: '2026-02-04 10:00:00', msg: 'Vault indexing started: scanning new entries.' },
        { time: '2026-02-04 23:55:59', msg: 'Entity extraction complete. Relations mapped.' },
      ]
    },
    {
      id: '05',
      title: 'Neural Fabric',
      status: 'Active',
      abstract: 'Exploration of wearable biometric feedback loops as drivers for adaptive internal environments. This project maps human stress levels to real-time spatial adjustments.',
      tags: ['EMG', 'WebSockets', 'OpenBCI', 'Fabrication'],
      logic: `graph LR
        A[EEG Sensor] --> B[Signal Processing]
        B --> C[Spatial Feedback]
        C --> D[Environment Adjustment]`,
      logs: [{ time: '2026-02-04 11:00:00', msg: 'Neural mapping calibrated.' }]
    },
    {
      id: '06',
      title: 'Xenobot Swarm',
      status: 'Proposed',
      abstract: 'Collective intelligence protocols for self-assembling biological building blocks. Investigating decentralized coordination and emergent structural forms.',
      tags: ['Swarm-Logic', 'Synthetic-Bio', 'Rust', 'Simulation'],
      logic: `graph TD
        A[Spawn] --> B[Coordination]
        B --> C[Assembly]
        C --> D[Optimization]`,
      logs: [{ time: '2026-02-04 12:00:00', msg: 'Simulation initialized.' }]
    }
  ];

  const handleExpNav = (id) => {
    setActiveExp(id);
    const el = document.getElementById(`exp-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-cyan-100 animate-in fade-in duration-700">

      {/* FIXED HEADER BAR - Anchored after global rail */}
      <nav className="fixed left-[7.5rem] top-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 z-[40] px-10 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-cyan-500 flex items-center gap-2 group transition-colors"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Terminal
        </button>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Auth: A.KHAPARDE</span>
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        </div>
      </nav>

      <div className="flex-1 flex justify-center pr-24">
        <main className="px-12 py-32 max-w-5xl w-full">
          <div className="flex gap-12 items-start relative">

            {/* 1. STICKY LEFT SIDEBAR: EXPERIMENT INDEX */}
            <aside
              className="w-64 hidden lg:block flex-shrink-0 z-10 ml-24"
              style={{ position: 'sticky', top: '6rem', height: 'fit-content' }}
            >
              <div className="mb-8">
                <h3 className="text-[10px] font-bold text-[#020024] uppercase tracking-[0.3em] mb-6 border-l-2 border-cyan-500 pl-4">Experiment Index</h3>
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
                  {experiments.map((exp) => (
                    <button
                      key={exp.id}
                      onClick={() => handleExpNav(exp.id)}
                      className={`w-full text-left group flex items-center gap-3 transition-all ${activeExp === exp.id ? 'translate-x-2' : ''
                        }`}
                    >
                      <span className={`font-mono text-xs transition-colors ${activeExp === exp.id ? 'text-cyan-500 font-bold' : 'text-slate-300'
                        }`}>
                        {exp.id}
                      </span>
                      <span className={`text-[11px] font-bold uppercase tracking-widest transition-colors ${activeExp === exp.id ? 'text-[#020024]' : 'text-slate-400 group-hover:text-slate-600'
                        }`}>
                        {exp.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]"></div>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Lab_Node_Active</span>
                </div>
              </div>
            </aside>

            {/* 2. THE MAIN CONTENT AREA: CLEAN WHITE CANVAS WITH 2PX BORDER */}
            <div className="flex-1 max-w-4xl bg-white border border-slate-100 rounded-[48px] p-12 md:p-16 shadow-2xl shadow-slate-200/50 relative overflow-hidden min-h-[800px]">
              {/* Subtle Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 to-[#020024]"></div>

              <header className="mb-24 flex flex-col md:flex-row justify-between items-start border-b border-slate-100 pb-12 gap-8">
                <div>
                  <h1 className="text-sm font-mono text-cyan-600 mb-2 tracking-tighter uppercase tracking-widest">RESEARCH_LEDGER.v26</h1>
                  <p className="text-5xl font-extrabold tracking-tighter text-[#020024]">Systems Lab</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-px h-12 bg-slate-100 hidden md:block"></div>
                  <div className="text-right font-mono text-[10px] text-slate-400 leading-relaxed uppercase tracking-widest">
                    DATE: {new Date().toLocaleDateString('en-GB').replace(/\//g, '.')} <br />
                    LOC: US_LAB_NODE_63 <br />
                    MODE: SOVEREIGN
                  </div>
                </div>
              </header>

              {/* 2. CONTENT FORMATTING: LAB REPORT TEMPLATES */}
              <div className="space-y-32">
                {experiments.map((exp) => (
                  <LabReport key={exp.id} {...exp} />
                ))}
              </div>

              <footer className="mt-32 pt-12 border-t border-dashed border-slate-200 flex flex-col items-center">
                <div className="w-16 h-1 bg-[#020024] mb-8 rounded-full"></div>
                <p className="text-[10px] font-mono text-slate-300 tracking-[0.5em] uppercase mb-4">Archive_Process_Seal</p>
              </footer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState('home');
  const [activeTab, setActiveTab] = useState('home');
  const [mounted, setMounted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  // Sync activeTab with current route
  useEffect(() => {
    if (location.pathname === '/lab') {
      setActiveTab('lab');
    } else {
      setActiveTab('home');
    }
  }, [location.pathname]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { id: 'home', icon: Home, label: 'Command Center' },
    { id: 'enterprise', icon: Briefcase, label: 'Executive Experience' },
    { id: 'research', icon: GraduationCap, label: 'Whitepapers' },
    { id: 'lab', icon: FlaskConical, label: 'Systems Lab' },
    { id: 'insights', icon: PenTool, label: 'Knowledge Grid' },
    { id: 'global', icon: Globe, label: 'Network' },
  ];

  const domains = [
    {
      id: 'revenue',
      title: 'Revenue Impact',
      stat: '$52M+',
      sub: 'AI & Cloud Transformations',
      icon: Zap,
      gradient: 'from-white via-[#f0f9ff] to-[#e0f2fe]',
      glowColor: 'bg-blue-400/10',
      accentColor: '#0ea5e9',
      dark: false,
      badge: 'Metric A',
      details: ['Revenue Impact', 'Digital Strategy', 'Cloud Transformation'],
      link: 'View Impact Report',
      linkAction: () => setActiveTab('enterprise')
    },
    {
      id: 'leadership',
      title: 'Global Leadership',
      stat: '100+ Staff',
      sub: 'Cross-Functional Management',
      icon: Shield,
      gradient: 'from-white via-[#f8fafc] to-[#f1f5f9]',
      glowColor: 'bg-indigo-400/10',
      accentColor: '#6366f1',
      dark: false,
      badge: 'Metric B',
      details: ['Resource Management', 'Strategy Execution', 'Global Ops'],
      link: 'Operational Experience',
      linkAction: () => setActiveTab('enterprise')
    },
    {
      id: 'projects',
      title: 'Delivery Portfolio',
      stat: '15+ Projects',
      sub: "Nestlé, Coca-Cola & Kellogg's",
      icon: Briefcase,
      gradient: 'from-white via-[#fdf4ff] to-[#f5f3ff]',
      glowColor: 'bg-purple-400/10',
      accentColor: '#a855f7',
      dark: false,
      badge: 'Metric C',
      details: ['End-to-End CGS', 'Supply Chain', 'Vendor Mgt'],
      link: 'Portfolio Details',
      linkAction: () => setActiveTab('enterprise')
    },
    {
      id: 'lab',
      title: 'Systems Lab',
      stat: 'Case Studies',
      sub: 'Complex Systems Research',
      icon: Microscope,
      gradient: 'from-[#020024] via-[#090979] to-[#00D4FF]',
      glowColor: 'bg-[#00D4FF]/40',
      accentColor: '#00D4FF',
      dark: true,
      badge: 'Research',
      details: ['Arch Linux', 'Proxmox', 'Bio-Digital'],
      link: 'Enter Lab',
      linkAction: () => navigate('/lab')
    }
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#020024] font-sans selection:bg-[#00D4FF]/30 flex overflow-x-hidden">
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 w-20 h-[70vh] bg-white/70 backdrop-blur-2xl rounded-[2.5rem] flex flex-col items-center justify-between py-10 shadow-[0_20px_80px_rgba(0,0,0,0.06)] z-50 border border-[#E0E7FF]">
        <div className="relative group cursor-pointer">
          <div className="absolute inset-0 bg-[#00D4FF] blur-xl opacity-30 group-hover:opacity-60 transition-opacity rounded-full" />
          <div className="relative p-3 bg-gradient-to-br from-[#020024] to-[#090979] rounded-2xl shadow-xl transform group-hover:rotate-12 transition-transform duration-500">
            <Command size={24} className="text-[#00D4FF]" />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                if (link.id === 'lab') {
                  navigate('/lab');
                } else {
                  navigate('/');
                }
              }}
              className="relative group"
            >
              <div
                className={`absolute inset-0 rounded-2xl blur-lg transition-all duration-500
                  ${activeTab === link.id
                    ? 'bg-gradient-to-r from-[#00D4FF] to-[#020024] opacity-40'
                    : 'bg-transparent opacity-0 group-hover:opacity-20 group-hover:bg-[#00D4FF]'}
                `}
              />
              <div
                className={`relative p-3.5 rounded-2xl transition-all duration-500 flex items-center justify-center
                  ${activeTab === link.id
                    ? 'bg-gradient-to-br from-[#020024] to-[#090979] text-[#00D4FF] shadow-[0_10px_30px_rgba(0,212,255,0.3)] scale-110'
                    : 'bg-transparent text-slate-400 hover:text-[#020024] hover:bg-white/50 hover:shadow-md'}
                `}
              >
                <link.icon size={22} strokeWidth={activeTab === link.id ? 2.5 : 1.5} />
              </div>
              <div className={`absolute -right-2 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-gradient-to-b from-[#00D4FF] to-[#020024] rounded-full transition-all duration-500 ${activeTab === link.id ? 'opacity-100' : 'opacity-0'}`} />
              <span className="absolute left-20 bg-gradient-to-r from-[#020024] to-[#090979] text-white px-4 py-2 rounded-xl text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-4 group-hover:translate-x-0 pointer-events-none whitespace-nowrap shadow-xl">
                {link.label}
              </span>
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="w-3 h-3 rounded-full bg-[#00D4FF] animate-ping absolute inset-0" />
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#020024] shadow-[0_0_20px_#00D4FF]" />
        </div>
      </nav>

      <div className="flex-1 ml-32 h-screen overflow-y-auto custom-scrollbar relative min-w-0">
        <Routes>
          <Route path="/lab" element={<PhygitalExperiments onBack={() => navigate('/')} />} />
          <Route path="/" element={
            <div className="flex justify-center pr-24">
              <main className="px-12 py-16 max-w-5xl w-full">
                <header className="mb-24 relative">
                  <MotionWrapper type="fade-in">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                            <div className={`w-full h-full bg-gradient-to-br ${i === 1 ? 'from-[#00D4FF] to-[#020024]' : 'from-slate-200 to-slate-300'}`} />
                          </div>
                        ))}
                      </div>
                      <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[#020024]/40 flex items-center gap-2">
                        <span className="w-2 h-px bg-[#00D4FF]" />
                        Sovereign Research Terminal
                      </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-[#020024] leading-[1.1] mb-8 max-w-4xl">
                      Abhishek Khaparde: <br />
                      <span className="text-slate-400">Principal Systems Architect</span> <br />
                      & PhD Researcher.
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-500 font-light mb-12 max-w-3xl leading-relaxed">
                      Bridging 15 years of <span className="text-[#020024] font-medium font-mono">Global CGS Strategy</span> with Applied Intelligence.
                    </p>

                    <div className="flex flex-col md:flex-row md:items-center gap-10">
                      <div className="flex items-center gap-4 bg-slate-50 border border-[#E0E7FF] px-6 py-3 rounded-2xl shadow-sm">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#020024] to-[#090979] rounded-xl flex items-center justify-center">
                          <Terminal size={20} className="text-[#00D4FF]" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black tracking-widest uppercase text-slate-400">Current Node</span>
                          <span className="text-sm font-bold text-[#020024]">Executive Command Center</span>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <button
                          onClick={() => setCurrentPage('phygital')}
                          className="px-8 py-4 bg-[#020024] text-white rounded-2xl font-medium hover:bg-[#00D4FF] hover:text-[#020024] transition-all duration-500 shadow-2xl shadow-[#020024]/20 flex items-center gap-2 group border border-transparent hover:border-[#020024]"
                        >
                          Enter Systems Lab <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </MotionWrapper>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 perspective-1000">
                  {domains.map((domain, idx) => (
                    <MotionWrapper key={domain.id} delay={300 + (idx * 150)} type="fade-up">
                      <div
                        onMouseEnter={() => setHoveredCard(domain.id)}
                        onMouseLeave={() => setHoveredCard(null)}
                        className={`group relative min-h-[480px] rounded-[3rem] overflow-hidden transition-all duration-700 cursor-pointer border
                  ${domain.dark ? 'text-white border-white/10' : 'text-[#020024] border-[#E0E7FF]'}
                  ${hoveredCard && hoveredCard !== domain.id ? 'opacity-40 grayscale-[0.5] scale-[0.98]' : 'scale-100'}
                `}
                        style={{
                          boxShadow: hoveredCard === domain.id
                            ? `0 40px 80px ${domain.dark ? domain.accentColor + '30' : 'rgba(0,0,0,0.12)'}`
                            : `0 10px 40px ${domain.dark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.04)'}`
                        }}
                      >
                        <div className={`absolute inset-0 bg-gradient-to-br ${domain.gradient}`} />
                        <div
                          className={`absolute inset-0 transition-opacity duration-700 group-hover:opacity-50 ${domain.dark ? 'opacity-30' : 'opacity-20'}`}
                          style={{
                            backgroundImage: `radial-gradient(ellipse at 20% 0%, ${domain.accentColor}${domain.dark ? '40' : '20'} 0%, transparent 50%), 
                                      radial-gradient(ellipse at 80% 100%, ${domain.accentColor}${domain.dark ? '30' : '15'} 0%, transparent 50%)`
                          }}
                        />
                        <div className={`absolute -top-[20%] -right-[20%] w-[70%] h-[70%] rounded-full blur-[120px] transition-all duration-1000 ${domain.glowColor} ${hoveredCard === domain.id ? 'scale-150 opacity-100' : 'scale-100 opacity-40'}`} />

                        <div className="relative z-10 p-12 h-full flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <div
                              className={`p-4 rounded-2xl shadow-xl backdrop-blur-md transition-all duration-500 group-hover:rotate-[360deg] 
                        ${domain.dark ? 'bg-white/10 border border-white/20' : 'bg-white border border-[#E0E7FF]'}`}
                              style={{ boxShadow: `0 8px 32px ${domain.accentColor}${domain.dark ? '30' : '15'}` }}
                            >
                              <domain.icon size={32} style={{ color: domain.accentColor }} />
                            </div>
                            <div
                              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase"
                              style={{ backgroundColor: domain.dark ? `${domain.accentColor}30` : `${domain.accentColor}15`, color: domain.accentColor }}
                            >
                              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: domain.accentColor }} />
                              {domain.badge}
                            </div>
                          </div>

                          <div>
                            <h3 className="text-sm font-bold tracking-[0.2em] uppercase mb-2" style={{ color: domain.accentColor }}>
                              {domain.title}
                            </h3>
                            <h2 className={`text-4xl font-bold tracking-tighter mb-3 leading-tight ${domain.dark ? 'text-white' : 'text-[#020024]'}`}>
                              {domain.stat}
                            </h2>
                            <p className={`text-lg font-light mb-6 ${domain.dark ? 'text-white/70' : 'text-slate-500'}`}>
                              {domain.sub}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-8">
                              {domain.details.map((detail) => (
                                <span
                                  key={detail}
                                  className={`text-[11px] font-medium px-3 py-1.5 rounded-lg backdrop-blur-md border transition-all
                            ${domain.dark ? 'border-white/10 text-white/80 bg-white/5' : 'border-[#E0E7FF] text-slate-600 bg-white/80'}`}
                                >
                                  {detail}
                                </span>
                              ))}
                            </div>
                          </div>

                          <button
                            onClick={domain.linkAction}
                            className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-500"
                          >
                            <span className="text-xs font-bold flex items-center gap-2" style={{ color: domain.accentColor }}>
                              {domain.link} <ExternalLink size={14} />
                            </span>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${domain.dark ? 'bg-white text-[#020024]' : 'bg-[#020024] text-white'}`}>
                              <ArrowRight size={18} />
                            </div>
                          </button>
                        </div>
                      </div>
                    </MotionWrapper>
                  ))}
                </div>

                <div className="mt-24 p-8 rounded-[2rem] bg-white border border-[#E0E7FF] flex flex-wrap justify-between items-center gap-8 overflow-hidden relative group shadow-[0_10px_60px_rgba(0,0,0,0.04)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00D4FF]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[2000ms] ease-in-out" />
                  {[
                    { label: 'Active Research', value: '04' },
                    { label: 'Publications', value: '100+' },
                    { label: 'Global Network', value: '12' },
                    { label: 'Focus Area', value: 'Sovereign AI' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-[10px] font-black tracking-widest uppercase text-slate-400 mb-1">{item.label}</span>
                      <span className="text-2xl font-bold text-[#020024]">{item.value}</span>
                    </div>
                  ))}
                </div>

                <footer className="mt-24 pt-12 border-t border-[#E0E7FF]">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-slate-400 mb-12">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[#020024] font-bold text-xl">
                        <div className="w-8 h-8 bg-[#020024] rounded-lg flex items-center justify-center">
                          <Command size={16} className="text-[#00D4FF]" />
                        </div>
                        Sovereign Terminal
                      </div>
                      <p className="text-sm font-light leading-relaxed max-w-xs">
                        A private research interface for industrial-academic inquiry into sovereign AI and enterprise systems.
                      </p>
                    </div>

                    <div className="flex flex-col gap-3">
                      <span className="text-[#020024] font-bold text-xs uppercase tracking-widest">Quick Links</span>
                      <button onClick={() => setActiveTab('enterprise')} className="text-sm hover:text-[#00D4FF] transition-colors flex items-center gap-2 text-left">
                        Executive Experience <ArrowRight size={12} />
                      </button>
                      <button onClick={() => setActiveTab('research')} className="text-sm hover:text-[#00D4FF] transition-colors flex items-center gap-2 text-left">
                        Whitepapers <ArrowRight size={12} />
                      </button>
                      <button onClick={() => setCurrentPage('phygital')} className="text-sm hover:text-[#00D4FF] transition-colors flex items-center gap-2 text-left">
                        Systems Lab <ArrowRight size={12} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-gradient-to-br from-[#020024] to-[#090979] rounded-2xl p-6 relative overflow-hidden group cursor-pointer border border-[#00D4FF]/20">
                        <div className="absolute inset-0 bg-[#00D4FF]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative z-10">
                          <p className="text-[#00D4FF] text-xs font-bold mb-2 uppercase tracking-tighter">Status</p>
                          <p className="text-white text-sm font-light italic">"Knowledge is sovereign when it serves humanity."</p>
                          <div className="mt-4 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-400" />
                            <span className="text-[10px] font-mono text-white/50">Active | Research Mode</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-[#E0E7FF]">
                    <p className="text-xs text-slate-400 font-light leading-relaxed text-center max-w-3xl mx-auto">
                      All research and insights are independent academic inquiries and do not represent the views of current or past employers.
                    </p>
                    <p className="text-[10px] text-slate-300 text-center mt-4 font-mono">
                      © {new Date().getFullYear()} Abhishek Khaparde | Sovereign Systems Architect
                    </p>
                  </div>
                </footer>
              </main>
            </div>
          } />
        </Routes>
      </div>
    </div>
  );
};

export default App;
