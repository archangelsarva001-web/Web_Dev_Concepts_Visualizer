import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  Grid2X2, Sparkles, X, Code, Play, MousePointer2, ChevronDown, 
  BookOpen, LucideIcon, Lightbulb, Server, ShieldCheck, Database, Palette, Wrench,
  Activity, Cpu, Wifi, Clock
} from 'lucide-react';
import { FRONTEND_FEATURES, BACKEND_FEATURES, SECURITY_FEATURES, DATABASE_FEATURES, UX_FEATURES } from './lib/data';
import { Feature } from './types';
import clsx from 'clsx';

// --- HUD Components ---

const SystemHUD = () => {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-between text-[10px] md:text-xs font-mono text-gray-500 uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-emerald-500">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            SYSTEM ONLINE
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Cpu size={12} />
            <span>CORE: 34%</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Activity size={12} />
            <span>MEM: 12GB</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Wifi size={12} />
            <span>NET: 1Gbps</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Clock size={12} />
            <span>{time.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Reusable UI ---

const CollapsibleSection = ({ 
  title, 
  icon: Icon, 
  children, 
  defaultOpen = false,
  className = "" 
}: { 
  title: string; 
  icon?: LucideIcon; 
  children: React.ReactNode; 
  defaultOpen?: boolean;
  className?: string;
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={clsx("border border-white/10 rounded-xl overflow-hidden bg-white/5", className)}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors text-left"
      >
        <div className="flex items-center gap-2 font-medium text-sm text-gray-200">
          {Icon && <Icon size={16} className="text-indigo-400" />}
          <span className="tracking-wide">{title}</span>
        </div>
        <ChevronDown size={16} className={clsx("text-gray-500 transition-transform duration-300", isOpen && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-5 pt-0 pb-6 text-sm text-gray-400 border-t border-white/5 bg-black/20">
              <div className="pt-4">
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Data & Config ---

type SectionKey = 'frontend' | 'backend' | 'security' | 'database' | 'ux';

const SECTIONS: Record<SectionKey, { 
  title: string; 
  subtitle: string;
  description: string; 
  data: Feature[];
  icon: LucideIcon;
  color: string;
}> = {
  frontend: {
    title: "FRONTEND",
    subtitle: "VISUALIZER",
    description: "Interactive gallery exploring next-gen web interfaces.",
    data: FRONTEND_FEATURES,
    icon: Sparkles,
    color: "text-indigo-400 border-indigo-500"
  },
  backend: {
    title: "BACKEND",
    subtitle: "SIMULATOR",
    description: "Server-side patterns and microservices logic.",
    data: BACKEND_FEATURES,
    icon: Server,
    color: "text-emerald-400 border-emerald-500"
  },
  security: {
    title: "SECURITY",
    subtitle: "DEFENSE",
    description: "Cybersecurity threats and mitigation protocols.",
    data: SECURITY_FEATURES,
    icon: ShieldCheck,
    color: "text-rose-400 border-rose-500"
  },
  database: {
    title: "DATABASE",
    subtitle: "STRUCTURE",
    description: "Schema designs and query optimization strategies.",
    data: DATABASE_FEATURES,
    icon: Database,
    color: "text-blue-400 border-blue-500"
  },
  ux: {
    title: "UX PATTERNS",
    subtitle: "GALLERY",
    description: "User experience standards and behavioral psychology.",
    data: UX_FEATURES,
    icon: Palette,
    color: "text-purple-400 border-purple-500"
  }
};

// --- Main App ---

const App = () => {
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [activeTab, setActiveTab] = useState<SectionKey>('frontend');

  const currentSection = SECTIONS[activeTab];

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 selection:bg-indigo-500/30 font-sans">
      <SystemHUD />
      
      <div className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col relative z-0">
        
        {/* Decorative Grid Background */}
        <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20"
             style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
        />

        {/* Header & Nav */}
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
             <motion.div 
               key={activeTab}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="mb-2"
             >
               <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white/90">
                 {currentSection.title}
                 <span className={clsx("block text-2xl md:text-3xl font-light opacity-60", currentSection.color.split(' ')[0])}>
                   {currentSection.subtitle}
                 </span>
               </h1>
             </motion.div>
             <p className="text-gray-500 font-mono text-sm max-w-md border-l-2 border-white/10 pl-4 mt-4">
               {currentSection.description}
             </p>
          </div>

          {/* Sci-Fi Navigation Tabs */}
          <nav className="flex flex-wrap gap-1 bg-white/5 p-1 rounded-lg backdrop-blur-sm border border-white/10">
            {(Object.entries(SECTIONS) as [SectionKey, typeof currentSection][]).map(([key, section]) => {
               const isActive = activeTab === key;
               return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className="relative px-6 py-3 min-w-[100px] flex flex-col items-center justify-center rounded-md transition-all duration-300 group outline-none focus:outline-none"
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-bg"
                      className="absolute inset-0 bg-white/10 rounded-md shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="nav-line"
                      className={clsx("absolute top-0 left-2 right-2 h-[2px] shadow-[0_0_10px_currentColor]", section.color.split(' ')[1])} // border-color class used for glow
                    />
                  )}
                  
                  <section.icon size={20} className={clsx("relative z-10 mb-1 transition-colors", isActive ? "text-white" : "text-gray-500 group-hover:text-gray-300")} />
                  <span className={clsx("relative z-10 text-[10px] font-bold tracking-wider uppercase transition-colors", isActive ? "text-white" : "text-gray-500")}>
                    {key}
                  </span>

                  {/* Tech Corners for active state */}
                  {isActive && (
                    <>
                      <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/30" />
                      <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-white/30" />
                      <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-white/30" />
                      <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/30" />
                    </>
                  )}
                </button>
               );
            })}
          </nav>
        </header>

        {/* Content Grid */}
        {currentSection.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-20">
            {currentSection.data.map((feature, i) => (
              <motion.div
                key={feature.id}
                layoutId={`card-${feature.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedFeature(feature)}
                className={clsx(
                  "group relative overflow-hidden rounded-xl bg-[#0F0F0F] border border-white/10 cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]",
                  feature.colSpan === 2 ? "md:col-span-2" : "col-span-1",
                  "min-h-[260px] flex flex-col hover:border-white/20 hover:-translate-y-1"
                )}
              >
                {/* Hover Glow Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:via-indigo-500/5 transition-colors duration-500" />

                <div className="p-6 flex-1 flex flex-col relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-white/5 rounded-lg text-indigo-400 group-hover:text-white group-hover:bg-indigo-600 transition-all duration-300 shadow-lg group-hover:shadow-indigo-500/20">
                      <feature.icon size={24} />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded bg-white/5 text-gray-500 border border-white/5 group-hover:border-white/20 transition-colors">
                      {feature.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-indigo-200 transition-colors">{feature.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed">{feature.description}</p>
                </div>
                
                <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between bg-black/20">
                   <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-indigo-500 transition-colors" />
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-indigo-500 transition-colors delay-75" />
                      <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-indigo-500 transition-colors delay-150" />
                   </div>
                  <span className="text-xs text-indigo-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 uppercase tracking-wider">
                    <Play size={10} fill="currentColor" /> Initialize
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Futuristic Empty State */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex flex-col items-center justify-center min-h-[400px] border border-dashed border-white/10 rounded-3xl bg-white/5 relative overflow-hidden"
          >
             <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(255,255,255,0.02)_50%,transparent_100%)] animate-shimmer" style={{ backgroundSize: '100% 200%' }} />
             
             <div className="relative z-10 p-8 bg-black/50 backdrop-blur-xl rounded-2xl border border-white/10 flex flex-col items-center text-center max-w-md">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6 border border-red-500/20 animate-pulse">
                  <Wrench size={32} className="text-red-500" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2 tracking-tight">SYSTEM OFFLINE</h3>
                <p className="text-gray-400 mb-6">
                  The <span className="text-white font-mono">{currentSection.title}</span> module is currently awaiting data injection.
                </p>
                <div className="text-[10px] font-mono text-gray-600 border border-gray-800 px-3 py-1 rounded bg-black">
                  ERROR_CODE: NO_DATA_FOUND
                </div>
             </div>
          </motion.div>
        )}
      </div>

      {/* Detailed Modal Overlay */}
      <AnimatePresence>
        {selectedFeature && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFeature(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-lg"
            />
            
            <motion.div
              layoutId={`card-${selectedFeature.id}`}
              className="relative w-full max-w-6xl h-[90vh] bg-[#0A0A0A] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row z-10"
            >
              {/* Left: Demo Area */}
              <div className="flex-1 flex flex-col h-[50%] md:h-full overflow-hidden relative bg-[#050505] border-b md:border-b-0 md:border-r border-white/10">
                <div className="absolute top-4 left-4 z-10 flex items-center gap-3">
                   <div className="p-2.5 bg-indigo-600 rounded text-white shadow-[0_0_20px_rgba(79,70,229,0.5)]">
                    <selectedFeature.icon size={20} />
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-lg leading-none">{selectedFeature.title}</h2>
                    <span className="text-[10px] text-gray-500 font-mono uppercase">Interactive Demo</span>
                  </div>
                </div>

                <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto relative">
                   <div className="absolute inset-0 opacity-10 pointer-events-none" 
                        style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
                   />
                  <div className="w-full h-full max-w-2xl mx-auto flex items-center justify-center relative z-0">
                    <selectedFeature.component isActive={true} />
                  </div>
                </div>
              </div>

              {/* Right: Info & Code */}
              <div className="w-full md:w-[480px] bg-[#111] flex flex-col h-[50%] md:h-full relative">
                <div className="absolute top-4 right-4 z-20">
                    <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedFeature(null); }}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white border border-white/5"
                    >
                        <X size={20} />
                    </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 custom-scrollbar bg-black/20">
                  
                  {/* Overview */}
                  <div className="mt-6 md:mt-2">
                     <h4 className="text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-mono">Description</h4>
                     <p className="text-gray-200 leading-relaxed text-base border-l-2 border-indigo-500 pl-4 py-1 bg-gradient-to-r from-indigo-500/10 to-transparent">
                       {selectedFeature.description}
                     </p>
                  </div>

                  {/* Interactive Guide */}
                  <CollapsibleSection title="Interactive Guide" icon={MousePointer2} defaultOpen className="border-indigo-500/20 bg-indigo-500/5">
                    <p className="leading-relaxed text-indigo-200/90 text-sm">
                      {selectedFeature.interaction}
                    </p>
                  </CollapsibleSection>

                  {/* Layman Terms */}
                  <CollapsibleSection title="For Humans (Simplified)" icon={Lightbulb} className="bg-emerald-900/10 border-emerald-500/20">
                    <div className="relative pl-4">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500/30 rounded-full" />
                        <p className="leading-relaxed text-emerald-100/80 italic text-sm">
                          "{selectedFeature.layman}"
                        </p>
                    </div>
                  </CollapsibleSection>

                  {/* Theory */}
                  <CollapsibleSection title="Theoretical Concept" icon={BookOpen} defaultOpen>
                    <div className="relative pt-2">
                        <ul className="space-y-6">
                            {selectedFeature.theory.split('. ').filter(s => s.trim().length > 5).map((sentence, idx) => {
                                const cleanSentence = sentence.trim();
                                const finalSentence = cleanSentence.endsWith('.') || cleanSentence.endsWith('?') || cleanSentence.endsWith('!') ? cleanSentence : `${cleanSentence}.`;
                                const number = (idx + 1).toString().padStart(2, '0');
                                
                                return (
                                    <li key={idx} className="relative flex gap-4 group">
                                        {/* Number Badge */}
                                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs font-mono text-gray-500 group-hover:text-indigo-400 group-hover:border-indigo-500/50 transition-colors shadow-sm">
                                            {number}
                                        </div>

                                        {/* Text */}
                                        <div className="pt-1">
                                            <span className="text-sm leading-relaxed text-gray-300 font-light opacity-90 group-hover:opacity-100 transition-opacity block">
                                                {finalSentence}
                                            </span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                  </CollapsibleSection>

                  {/* Code */}
                  <CollapsibleSection title="Source Code" icon={Code}>
                    <div className="relative group">
                      <pre className="font-mono text-[10px] text-indigo-300 leading-relaxed whitespace-pre-wrap overflow-x-auto p-3 bg-black/50 rounded-lg border border-white/5 shadow-inner">
                        {selectedFeature.codeSnippet}
                      </pre>
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <span className="text-[9px] text-gray-500 bg-black/80 px-1 rounded">JS/TS</span>
                      </div>
                    </div>
                  </CollapsibleSection>
                  
                  <div className="h-10" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;