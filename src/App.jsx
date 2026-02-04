import React, { useState, useEffect } from 'react';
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
  Tractor,
  HardHat
} from 'lucide-react';

// Advanced Motion Wrapper with staggering and scale effects
const MotionWrapper = ({ children, delay = 0, type = "fade-up" }) => (
  <div
    className={`animate-in ${type} fill-mode-both`}
    style={{ animationDelay: `${delay}ms`, animationDuration: '800ms' }}
  >
    {children}
  </div>
);

// Phygital Experiments Sub-Page Component
const PhygitalExperiments = ({ onBack }) => {
  const caseStudies = [
    {
      id: 'goat-farm',
      title: 'Goat Farm AI',
      category: 'Agricultural Intelligence',
      status: 'Active Research',
      icon: Leaf,
      description: 'Applying machine learning to optimize livestock management, health monitoring, and resource allocation in a complex agricultural ecosystem.',
      details: [
        'Computer vision for herd health monitoring',
        'Predictive analytics for feed optimization',
        'IoT sensor integration for environmental control',
        'Resource allocation optimization algorithms'
      ],
      challenges: 'Managing biological systems with high variability while maintaining profitability and animal welfare standards.',
      learnings: 'Complex systems require adaptive algorithms that account for seasonal variations, individual animal differences, and market fluctuations.'
    },
    {
      id: 'construction',
      title: 'AI-Assisted Construction',
      category: 'Generative Design',
      status: 'Applied Prototype',
      icon: Building2,
      description: 'Leveraging generative AI and computational design for structural optimization, material selection, and construction sequencing in residential projects.',
      details: [
        'Generative design for structural optimization',
        'Material selection based on cost-performance analysis',
        'Construction sequencing algorithms',
        'Quality control through image analysis'
      ],
      challenges: 'Bridging the gap between digital design outputs and practical construction constraints in rural settings.',
      learnings: 'Phygital systems must account for human expertise and local conditions that cannot be fully captured in digital models.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#020024] font-sans selection:bg-[#00D4FF]/30">
      <div className="max-w-[1200px] mx-auto px-8 py-16">
        {/* Back Navigation */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-[#020024] transition-colors mb-12 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </button>

        {/* Page Header */}
        <MotionWrapper type="fade-in">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-[#020024] to-[#090979] rounded-2xl">
                <Microscope size={24} className="text-[#00D4FF]" />
              </div>
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[#020024]/40">
                Applied Research Lab
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-[#020024] mb-6">
              Phygital Experiments
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl font-light leading-relaxed">
              Documenting the convergence of physical and digital systems through hands-on case studies in
              <span className="text-[#020024] font-medium"> complex systems management</span>.
            </p>
          </div>
        </MotionWrapper>

        {/* Case Studies Grid */}
        <div className="space-y-12">
          {caseStudies.map((study, idx) => (
            <MotionWrapper key={study.id} delay={200 + (idx * 150)} type="fade-up">
              <div className="bg-white rounded-[2.5rem] border border-[#E0E7FF] p-10 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-500 group">
                {/* Case Study Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
                  <div className="flex items-start gap-5">
                    <div className="p-4 bg-gradient-to-br from-[#020024] to-[#090979] rounded-2xl shadow-xl group-hover:rotate-6 transition-transform duration-500">
                      <study.icon size={28} className="text-[#00D4FF]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black tracking-[0.2em] uppercase text-[#00D4FF] block mb-1">
                        {study.category}
                      </span>
                      <h2 className="text-3xl font-bold tracking-tight text-[#020024]">
                        {study.title}
                      </h2>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#00D4FF]/10 text-[#0891b2] text-xs font-bold uppercase tracking-wider">
                    <div className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
                    {study.status}
                  </div>
                </div>

                {/* Description */}
                <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
                  {study.description}
                </p>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-sm font-bold text-[#020024] uppercase tracking-wider mb-4">
                      Research Focus Areas
                    </h3>
                    <ul className="space-y-3">
                      {study.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] mt-2 flex-shrink-0" />
                          <span className="text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-[#020024] uppercase tracking-wider mb-3">
                        Key Challenges
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed bg-slate-50 p-4 rounded-xl border border-[#E0E7FF]">
                        {study.challenges}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#020024] uppercase tracking-wider mb-3">
                        Learnings
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed bg-[#00D4FF]/5 p-4 rounded-xl border border-[#00D4FF]/20">
                        {study.learnings}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-16 pt-8 border-t border-[#E0E7FF] text-center">
          <p className="text-xs text-slate-400 font-light">
            These case studies represent ongoing personal research into phygital systems and do not represent professional work products.
          </p>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeTab, setActiveTab] = useState('home');
  const [mounted, setMounted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { id: 'home', icon: Home, label: 'Command Center' },
    { id: 'enterprise', icon: Briefcase, label: 'Executive Experience' },
    { id: 'research', icon: GraduationCap, label: 'Whitepapers' },
    { id: 'lab', icon: FlaskConical, label: 'Applied Experiments' },
    { id: 'insights', icon: PenTool, label: 'Knowledge Grid' },
    { id: 'global', icon: Globe, label: 'Network' },
  ];

  // Four Frosted Glass Quadrants
  const domains = [
    {
      id: 'leadership',
      title: 'Leadership',
      stat: '$52M+ Impact',
      sub: '15+ Years CGS Strategy',
      icon: Shield,
      gradient: 'from-white via-[#f8fafc] to-[#e0f7ff]',
      glowColor: 'bg-[#00D4FF]/20',
      accentColor: '#00D4FF',
      dark: false,
      badge: 'Active',
      details: ['Revenue Growth', 'Team Leadership', 'Digital Strategy'],
      link: 'Executive Experience',
      linkAction: () => setActiveTab('enterprise')
    },
    {
      id: 'research',
      title: 'Research',
      stat: 'AI Governance',
      sub: 'Vendor Selection (PhD)',
      icon: GraduationCap,
      gradient: 'from-white via-[#f0f9ff] to-[#e0f2fe]',
      glowColor: 'bg-[#00D4FF]/15',
      accentColor: '#0891b2',
      dark: false,
      badge: 'Academic',
      details: ['DORA Framework', 'EHDS Compliance', 'Sovereign AI'],
      link: 'Whitepapers',
      linkAction: () => setActiveTab('research')
    },
    {
      id: 'lab',
      title: 'The Lab',
      stat: 'Edge Compute',
      sub: 'Bio-Tech & Generative Construction',
      icon: Terminal,
      gradient: 'from-[#020024] via-[#090979] to-[#00D4FF]',
      glowColor: 'bg-[#00D4FF]/40',
      accentColor: '#00D4FF',
      dark: true,
      badge: 'Experiments',
      details: ['Arch Linux', 'Proxmox', 'Phygital Systems'],
      link: 'Applied Experiments',
      linkAction: () => setCurrentPage('phygital')
    },
    {
      id: 'insights',
      title: 'Insights',
      stat: 'Knowledge Grid',
      sub: '100+ Industry Deep-Dives',
      icon: FileText,
      gradient: 'from-white via-[#f8fafc] to-[#f0fdf4]',
      glowColor: 'bg-[#00D4FF]/20',
      accentColor: '#059669',
      dark: false,
      badge: 'Archive',
      details: ['Retail AI', 'Sovereign Data', 'Operations'],
      link: 'Browse Archive',
      linkAction: () => setActiveTab('insights')
    }
  ];

  if (!mounted) return null;

  // Render Phygital Experiments sub-page
  if (currentPage === 'phygital') {
    return <PhygitalExperiments onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#020024] font-sans selection:bg-[#00D4FF]/30 flex overflow-x-hidden">

      {/* VisionOS Sidebar */}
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
              onClick={() => setActiveTab(link.id)}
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

      {/* Main Content Area */}
      <main className="flex-1 ml-32 mr-12 py-16 max-w-[1400px] mx-auto">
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

            {/* Primary Header */}
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-[#020024] leading-[0.95] mb-6">
              Abhishek{' '}
              <span className="relative inline-block">
                Khaparde
                <svg className="absolute -bottom-2 left-0 w-full h-2 text-[#00D4FF]/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
              <span className="text-[#00D4FF] animate-pulse">.</span>
            </h1>

            {/* Title Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#020024] to-[#090979] text-white mb-8 shadow-xl">
              <Shield size={16} className="text-[#00D4FF]" />
              <span className="text-sm font-semibold tracking-wide">Sovereign Systems Architect</span>
            </div>

            {/* Secondary Header */}
            <p className="text-lg md:text-xl text-slate-500 font-medium mb-10">
              PhD Researcher (IIT Kanpur) <span className="text-[#00D4FF]">|</span> 15+ Years Global CGS Leadership
            </p>

            <div className="flex flex-col md:flex-row md:items-end gap-12">
              <p className="text-xl text-slate-500 max-w-xl font-light leading-relaxed">
                Industrial-academic research at the intersection of <span className="text-[#020024] font-medium">sovereign AI governance</span> and enterprise digital transformation.
              </p>
              <div className="flex gap-4">
                <button className="px-8 py-4 bg-[#020024] text-white rounded-2xl font-medium hover:bg-[#00D4FF] hover:text-[#020024] transition-all duration-500 shadow-2xl shadow-[#020024]/20 flex items-center gap-2 group border border-transparent hover:border-[#020024]">
                  Access Research <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </MotionWrapper>
        </header>

        {/* Four Frosted Glass Quadrants */}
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
                {/* Background */}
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

                  {/* Link Action */}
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

        {/* Metrics Strip */}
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

        {/* Footer with Compliance */}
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
                Phygital Experiments <ArrowRight size={12} />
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

          {/* Compliance Footer */}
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
  );
};

export default App;
